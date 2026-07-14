import { config } from 'dotenv'
import axios from 'axios'

config()

const IAM_URL  = process.env.IBM_IAM_URL
const API_KEY  = process.env.WATSONX_API_KEY
const BASE_URL = process.env.WATSONX_BASE_URL
const AGENT_ID = process.env.WATSONX_AGENT_ID
const ENV_ID   = process.env.WATSONX_AGENT_ENVIRONMENT_ID
const ORCH_ID  = process.env.WATSONX_ORCHESTRATION_ID  // 309c9f..._{instanceId}

// Extract instance ID from orchestrationID (part after the underscore)
const instanceId = ORCH_ID?.split('_')[1]   // 065900bb-10ad-4885-9578-2aeb3a134ae1
const accountId  = ORCH_ID?.split('_')[0]   // 309c9f972c9045459893195fee6b350f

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

async function tryEndpoint(label, url, payload, headers) {
  process.stdout.write('  Testing ' + label + '... ')
  try {
    const res = await axios.post(url, payload, { headers, timeout: 30000 })
    console.log('HTTP ' + res.status + ' OK')
    console.log('    Response keys:', Object.keys(res.data).join(', '))
    return true
  } catch (e) {
    const status = e.response?.status || 'NETWORK_ERR'
    const msg    = e.response?.data?.message || e.response?.data?.error || e.message
    console.log('HTTP ' + status + ' — ' + String(msg).slice(0, 100))
    return false
  }
}

async function main() {
  console.log('\n  Endpoint Discovery for IBM watsonx Orchestrate')
  console.log('  BASE_URL :', BASE_URL)
  console.log('  AGENT_ID :', AGENT_ID)
  console.log('  ENV_ID   :', ENV_ID)
  console.log('  INST_ID  :', instanceId)
  console.log('  ─────────────────────────────────────────────\n')

  const token = await getToken()
  console.log('  IAM token: OK\n')

  const commonHeaders = {
    Authorization: 'Bearer ' + token,
    'Content-Type': 'application/json',
    'X-Agent-Environment-ID': ENV_ID,
  }
  const simpleMsg = { agent_id: AGENT_ID, messages: [{ role: 'user', content: 'Hi' }] }

  // Try all known endpoint patterns for watsonx Orchestrate
  const candidates = [
    // Standard /v1/chat
    ['POST /v1/chat',
      BASE_URL + '/v1/chat', simpleMsg, commonHeaders],

    // With instance prefix
    ['POST /instances/{id}/v1/chat',
      BASE_URL + '/instances/' + instanceId + '/v1/chat', simpleMsg, commonHeaders],

    // watsonx.ai foundation model endpoint
    ['POST /ml/v1/text/chat',
      BASE_URL + '/ml/v1/text/chat?version=2024-05-31',
      { model_id: 'ibm/granite-13b-chat-v2', messages: [{ role: 'user', content: 'Hi' }] },
      { ...commonHeaders }],

    // Agent session creation
    ['POST /v1/agents/{id}/sessions (session create)',
      BASE_URL + '/v1/agents/' + AGENT_ID + '/sessions', {}, commonHeaders],

    // Orchestrate v2 agent chat
    ['POST /v2/agents/{id}/chat',
      BASE_URL + '/v2/agents/' + AGENT_ID + '/chat', simpleMsg, commonHeaders],

    // With orchestration prefix
    ['POST /v1/orchestrate/agents/{id}/sessions',
      BASE_URL + '/v1/orchestrate/agents/' + AGENT_ID + '/sessions', {}, commonHeaders],
  ]

  for (const [label, url, payload, headers] of candidates) {
    const hit = await tryEndpoint(label, url, payload, headers)
    if (hit) {
      console.log('\n  WORKING ENDPOINT FOUND:', url)
      break
    }
  }

  console.log('\n  Probe complete.\n')
}

main().catch(e => { console.error(e.message); process.exit(1) })
