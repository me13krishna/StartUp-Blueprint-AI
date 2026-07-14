import axios from 'axios'
import { readFileSync } from 'fs'

// Manually parse .env so values are always fresh (no module-level caching)
const envRaw = readFileSync('.env', 'utf8')
const env = {}
envRaw.split('\n').filter(l => l && !l.startsWith('#')).forEach(l => {
  const [k, ...v] = l.split('=')
  env[k.trim()] = v.join('=').trim()
})

const IAM_URL    = env.IBM_IAM_URL    || 'https://iam.cloud.ibm.com/identity/token'
const API_KEY    = env.WATSONX_API_KEY
const PROJECT_ID = env.WATSONX_PROJECT_ID

const REGIONS = ['au-syd', 'us-south', 'eu-de', 'eu-gb', 'jp-tok']
const MODELS  = [
  'ibm/granite-13b-chat-v2',
  'ibm/granite-3-8b-instruct',
  'meta-llama/llama-3-70b-instruct',
  'meta-llama/llama-3-1-70b-instruct',
  'ibm/granite-13b-instruct-v2',
]

async function getToken() {
  const body = new URLSearchParams({ grant_type: 'urn:ibm:params:oauth:grant-type:apikey', apikey: API_KEY })
  const r = await axios.post(IAM_URL, body.toString(), {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, timeout: 15000,
  })
  return r.data.access_token
}

async function tryCall(region, model, token) {
  try {
    const r = await axios.post(
      `https://${region}.ml.cloud.ibm.com/ml/v1/text/generation?version=2023-05-29`,
      { model_id: model, input: 'Say: OK', project_id: PROJECT_ID, parameters: { max_new_tokens: 5 } },
      { headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }, timeout: 20000 }
    )
    const text = r.data?.results?.[0]?.generated_text?.trim() || 'response received'
    return { ok: true, text }
  } catch(e) {
    const code = e.response?.data?.errors?.[0]?.code || e.response?.status || 'NET'
    const msg  = e.response?.data?.errors?.[0]?.message || e.message
    return { ok: false, code, msg: String(msg).slice(0, 80) }
  }
}

async function main() {
  console.log('\n  Region + Model Discovery')
  console.log('  Project ID:', PROJECT_ID, '\n')

  const token = await getToken()
  console.log('  IAM token: OK\n')

  let found = null

  for (const region of REGIONS) {
    process.stdout.write('  Region: ' + region.padEnd(10))
    const r = await tryCall(region, MODELS[0], token)
    if (r.ok) {
      console.log('✅  FOUND! Model:', MODELS[0], '— replied:', r.text)
      found = { region, model: MODELS[0] }
      break
    } else if (r.code === 'container_not_found') {
      console.log('✗  project not in this region')
    } else if (r.code === 'model_not_supported' || r.code === 404) {
      // Project found, wrong model — try other models
      console.log('✅  PROJECT FOUND — testing models...')
      for (const model of MODELS) {
        process.stdout.write('      Model: ' + model.padEnd(45))
        const mr = await tryCall(region, model, token)
        if (mr.ok) {
          console.log('✅  OK — replied:', mr.text)
          found = { region, model }
          break
        } else {
          console.log('✗  ' + mr.code)
        }
      }
      if (found) break
    } else {
      console.log('✗  ' + r.code + ' — ' + r.msg)
    }
  }

  if (found) {
    console.log('\n  ══════════════════════════════════════════')
    console.log('  ✅  WORKING COMBINATION FOUND:')
    console.log('      WATSONX_REGION   =', found.region)
    console.log('      WATSONX_MODEL_ID =', found.model)
    console.log('  ══════════════════════════════════════════\n')

    // Auto-update .env
    const fs = await import('fs')
    let env = fs.default.readFileSync('.env', 'utf8')
    env = env.replace(/^WATSONX_REGION=.*/m,   'WATSONX_REGION=' + found.region)
    env = env.replace(/^WATSONX_MODEL_ID=.*/m, 'WATSONX_MODEL_ID=' + found.model)
    fs.default.writeFileSync('.env', env)
    console.log('  .env auto-updated with working values.')
    console.log('  Run: npm run dev\n')
  } else {
    console.log('\n  ✗  No working region/model found for this project.')
    console.log('  The project may not have watsonx.ai service associated.')
    console.log('  Try: dataplatform.cloud.ibm.com → your project → Manage → Services → Add watsonx.ai\n')
  }
}

main().catch(e => { console.error(e.message); process.exit(1) })
