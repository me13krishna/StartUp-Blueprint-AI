import axios from 'axios'
import { readFileSync } from 'fs'

const envRaw = readFileSync('.env', 'utf8')
const env = {}
envRaw.split('\n').filter(l => l && !l.startsWith('#')).forEach(l => {
  const [k, ...v] = l.split('=')
  env[k.trim()] = v.join('=').trim()
})

const IAM_URL = env.IBM_IAM_URL || 'https://iam.cloud.ibm.com/identity/token'
const API_KEY = env.WATSONX_API_KEY

// Read project ID fresh from .env — plus try all known previous projects
const PROJECTS = [
  { id: env.WATSONX_PROJECT_ID, name: 'Current (.env)' },
  { id: 'b168dfe0-a943-4243-b667-faba3a90b054', name: 'Prompt Lab Practice' },
  { id: '2043d99e-01b3-4fd1-a1c4-7a453fcb9616', name: "Krishna's sandbox" },
].filter((p, i, arr) => p.id && arr.findIndex(x => x.id === p.id) === i)

const REGIONS = ['us-south', 'eu-de', 'au-syd', 'eu-gb', 'jp-tok']
const MODELS  = [
  'ibm/granite-13b-chat-v2',
  'ibm/granite-3-8b-instruct',
  'ibm/granite-8b-code-instruct',
  'meta-llama/llama-3-70b-instruct',
  'meta-llama/llama-3-1-70b-instruct',
]

async function getToken() {
  const body = new URLSearchParams({ grant_type: 'urn:ibm:params:oauth:grant-type:apikey', apikey: API_KEY })
  const r = await axios.post(IAM_URL, body.toString(), {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, timeout: 15000,
  })
  return r.data.access_token
}

async function tryGen(region, projectId, model, token) {
  try {
    const r = await axios.post(
      `https://${region}.ml.cloud.ibm.com/ml/v1/text/generation?version=2023-05-29`,
      { model_id: model, input: 'Say: OK', project_id: projectId, parameters: { max_new_tokens: 5 } },
      { headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }, timeout: 20000 }
    )
    return { ok: true, text: r.data?.results?.[0]?.generated_text?.trim() || 'responded' }
  } catch(e) {
    const code = e.response?.data?.errors?.[0]?.code || String(e.response?.status)
    const msg  = e.response?.data?.errors?.[0]?.message || e.message
    return { ok: false, code, msg: String(msg).slice(0, 100) }
  }
}

async function main() {
  console.log('\n  Trying all project + region + model combinations...\n')
  const token = await getToken()
  console.log('  IAM token: OK\n')

  for (const project of PROJECTS) {
    console.log(`  ── Project: ${project.name} (${project.id})`)
    for (const region of REGIONS) {
      // Quick check with first model
      const r = await tryGen(region, project.id, MODELS[0], token)
      if (r.ok) {
        console.log(`     ${region}: ✅ WORKING with ${MODELS[0]}`)
        // Save and done
        const fs = await import('fs')
        let envFile = fs.default.readFileSync('.env', 'utf8')
        envFile = envFile.replace(/^WATSONX_PROJECT_ID=.*/m, 'WATSONX_PROJECT_ID=' + project.id)
        envFile = envFile.replace(/^WATSONX_REGION=.*/m,     'WATSONX_REGION=' + region)
        envFile = envFile.replace(/^WATSONX_MODEL_ID=.*/m,   'WATSONX_MODEL_ID=' + MODELS[0])
        fs.default.writeFileSync('.env', envFile)
        console.log('\n  ✅ .env UPDATED AUTOMATICALLY:')
        console.log('     WATSONX_PROJECT_ID =', project.id)
        console.log('     WATSONX_REGION     =', region)
        console.log('     WATSONX_MODEL_ID   =', MODELS[0])
        console.log('\n  Run: npm run dev\n')
        return
      } else if (!r.code.includes('not_in') && !r.code.includes('container_not_found')) {
        // Project found in this region — try all models
        console.log(`     ${region}: project found — trying models...`)
        for (const model of MODELS) {
          const mr = await tryGen(region, project.id, model, token)
          if (mr.ok) {
            const fs = await import('fs')
            let envFile = fs.default.readFileSync('.env', 'utf8')
            envFile = envFile.replace(/^WATSONX_PROJECT_ID=.*/m, 'WATSONX_PROJECT_ID=' + project.id)
            envFile = envFile.replace(/^WATSONX_REGION=.*/m,     'WATSONX_REGION=' + region)
            envFile = envFile.replace(/^WATSONX_MODEL_ID=.*/m,   'WATSONX_MODEL_ID=' + model)
            fs.default.writeFileSync('.env', envFile)
            console.log(`       ✅ WORKING: ${model}`)
            console.log('\n  ✅ .env UPDATED AUTOMATICALLY:')
            console.log('     WATSONX_PROJECT_ID =', project.id)
            console.log('     WATSONX_REGION     =', region)
            console.log('     WATSONX_MODEL_ID   =', model)
            console.log('\n  Run: npm run dev\n')
            return
          } else {
            console.log(`       ✗ ${model.padEnd(40)} ${mr.code}`)
          }
        }
      } else {
        process.stdout.write('.')
      }
    }
    console.log()
  }

  console.log('\n  ✗ No working combination found.')
  console.log('  The WML instances linked to both projects are inactive.')
  console.log('\n  ACTION NEEDED:')
  console.log('  1. Go to: https://cloud.ibm.com/resources')
  console.log('  2. Find Watson Machine Learning → check its state')
  console.log('  3. If inactive/deleted → click 3-dot menu → Delete')
  console.log('  4. Create new: https://cloud.ibm.com/catalog/services/watson-machine-learning')
  console.log('     Plan: Lite | Region: us-south')
  console.log('  5. Go to dataplatform.cloud.ibm.com → Krishna sandbox → Manage → Services → Associate')
  console.log('  6. Run: node find-all.js\n')
}

main().catch(e => { console.error(e.message); process.exit(1) })
