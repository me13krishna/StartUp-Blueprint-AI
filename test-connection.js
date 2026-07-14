import { config } from 'dotenv'
import axios from 'axios'

config()

const IAM_URL    = process.env.IBM_IAM_URL
const API_KEY    = process.env.WATSONX_API_KEY
const PROJECT_ID = process.env.WATSONX_PROJECT_ID
const REGION     = process.env.WATSONX_REGION || 'us-south'
const MODEL_ID   = process.env.WATSONX_MODEL_ID || 'ibm/granite-13b-chat-v2'
const WXAI_BASE  = `https://${REGION}.ml.cloud.ibm.com`

async function getToken() {
  const body = new URLSearchParams({
    grant_type: 'urn:ibm:params:oauth:grant-type:apikey',
    apikey: API_KEY,
  })
  const res = await axios.post(IAM_URL, body.toString(), {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    timeout: 15000,
  })
  return res.data.access_token
}

async function main() {
  console.log('\n  Startup Blueprint AI — Connectivity Test (watsonx.ai)')
  console.log('  ──────────────────────────────────────────────────────\n')

  // ── Step 1: IAM Token ──────────────────────────────────────────────────────
  process.stdout.write('  [1/3] Fetching IAM Bearer token... ')
  let token
  try {
    token = await getToken()
    console.log('OK')
  } catch (e) {
    console.log('FAILED —', e.response?.data?.errorMessage || e.message)
    console.log('         Check: Is WATSONX_API_KEY set correctly in .env?')
    process.exit(1)
  }

  // ── Step 2: Validate PROJECT_ID format ────────────────────────────────────
  process.stdout.write('  [2/3] Checking WATSONX_PROJECT_ID... ')
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
  if (!PROJECT_ID || PROJECT_ID === 'your_watsonx_project_id_here' || !uuidRegex.test(PROJECT_ID)) {
    console.log('NOT SET')
    console.log('')
    console.log('  !! WATSONX_PROJECT_ID is missing or invalid.')
    console.log('     You need to create a watsonx.ai project:')
    console.log('')
    console.log('     1. Go to: https://dataplatform.cloud.ibm.com')
    console.log('     2. Click "New project" -> "Create an empty project"')
    console.log('     3. Name it "Blueprint AI" -> click Create')
    console.log('     4. Go to project -> Manage tab -> General')
    console.log('     5. Copy the "Project ID" UUID')
    console.log('     6. Paste it into .env as WATSONX_PROJECT_ID=')
    console.log('')
    process.exit(1)
  }
  console.log('OK  (' + PROJECT_ID + ')')

  // ── Step 3: Test actual generation ────────────────────────────────────────
  process.stdout.write('  [3/3] Testing watsonx.ai text generation (' + MODEL_ID + ')... ')
  try {
    const res = await axios.post(
      WXAI_BASE + '/ml/v1/text/generation?version=2023-05-29',
      {
        model_id: MODEL_ID,
        input: 'Reply with only the word: CONNECTED',
        project_id: PROJECT_ID,
        parameters: { max_new_tokens: 10 },
      },
      {
        headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
        timeout: 30000,
      }
    )
    const text = res.data?.results?.[0]?.generated_text?.trim() || JSON.stringify(res.data).slice(0, 80)
    console.log('OK')
    console.log('     Model replied:', text.slice(0, 60))
  } catch (e) {
    const status = e.response?.status
    const data   = e.response?.data
    console.log('FAILED  HTTP ' + status)
    console.log('        ', JSON.stringify(data).slice(0, 200))
    if (status === 400 && JSON.stringify(data).includes('project_id')) {
      console.log('\n     Check: Is WATSONX_PROJECT_ID a valid UUID from your watsonx.ai project?')
    }
    if (status === 404) {
      console.log('\n     Check: Does your project have access to model', MODEL_ID + '?')
      console.log('     Try: Set WATSONX_MODEL_ID=ibm/granite-13b-chat-v2 in .env')
    }
    process.exit(1)
  }

  console.log('\n  All checks passed.')
  console.log('  Run:  npm run dev\n')
}

main().catch(e => { console.error(e.message); process.exit(1) })
