import { config } from 'dotenv'
import axios from 'axios'

config()

const IAM_URL  = process.env.IBM_IAM_URL
const API_KEY  = process.env.WATSONX_API_KEY
const BASE_URL = process.env.WATSONX_BASE_URL
const AGENT_ID = process.env.WATSONX_AGENT_ID
const ENV_ID   = process.env.WATSONX_AGENT_ENVIRONMENT_ID
const ORCH_ID  = process.env.WATSONX_ORCHESTRATION_ID
const instanceId = ORCH_ID?.split('_')[1]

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
  process.stdout.write('  ' + label + '\n    ' + url + '\n    -> ')
  try {
    const res = await axios.post(url, payload, { headers, timeout: 30000 })
    const ct = res.headers['content-type'] || ''
    const isJson = ct.includes('json')
    const preview = isJson
      ? JSON.stringify(res.data).slice(0, 200)
      : String(res.data).slice(0, 80).replace(/[\n\r]/g, ' ')
    console.log('HTTP ' + res.status + (isJson ? ' [JSON]' : ' [HTML]') + '  ' + preview)
    if (isJson) return res.data
  } catch (e) {
    const s = e.response?.status || 'NET'
    const d = e.response?.data
    const m = d ? JSON.stringify(d).slice(0, 180) : e.message.slice(0, 100)
    console.log('HTTP ' + s + '  ' + m)
  }
  return null
}

async function main() {
  console.log('\n  Probing watsonx.ai REST API (foundation model text generation)...\n')
  const token = await getToken()
  console.log('  IAM token: OK\n')

  const base = {
    Authorization: 'Bearer ' + token,
    'Content-Type': 'application/json',
  }

  // watsonx.ai text generation uses project_id, not agent_id
  // Try all regional watsonx.ai endpoints
  const wxaiPayload = {
    model_id: 'ibm/granite-13b-chat-v2',
    input: 'Say only the word: HELLO',
    parameters: { max_new_tokens: 10 },
    // project_id will be needed — try env var or extract from CRN
    project_id: process.env.WATSONX_SPACE_ID || instanceId,
  }

  const wxaiHosts = [
    'https://us-south.ml.cloud.ibm.com',
    'https://eu-de.ml.cloud.ibm.com',
    'https://au-syd.ml.cloud.ibm.com',
    'https://jp-tok.ml.cloud.ibm.com',
  ]

  console.log('  ── Trying watsonx.ai /ml/v1/text/generation endpoints:\n')
  for (const host of wxaiHosts) {
    const hit = await tryEndpoint(
      'POST ' + host.replace('https://', '') + '/ml/v1/text/generation',
      host + '/ml/v1/text/generation?version=2023-05-29',
      wxaiPayload,
      base
    )
    if (hit) {
      console.log('\n  WORKING: watsonx.ai text generation at', host)
    }
    console.log()
  }

  // Also test the Orchestrate REST API with the session approach using a query param
  console.log('  ── Trying Orchestrate chat with query param version:\n')
  await tryEndpoint(
    'POST /api/v1/chat?version=2024-08-25',
    BASE_URL + '/api/v1/chat?version=2024-08-25',
    { agent_id: AGENT_ID, messages: [{ role: 'user', content: 'Hi' }] },
    { ...base, 'X-Agent-Environment-ID': ENV_ID }
  )
  console.log()

  // Try the newer /wxo/v1 path that some instances use
  console.log('  ── Trying /wxo/ prefixed paths:\n')
  await tryEndpoint(
    'POST /wxo/v1/agents/{id}/chat',
    BASE_URL + '/wxo/v1/agents/' + AGENT_ID + '/chat',
    { messages: [{ role: 'user', content: 'Hi' }] },
    { ...base, 'X-Agent-Environment-ID': ENV_ID }
  )
  console.log()

  await tryEndpoint(
    'POST /wxo/v1/chat',
    BASE_URL + '/wxo/v1/chat',
    { agent_id: AGENT_ID, messages: [{ role: 'user', content: 'Hi' }] },
    { ...base, 'X-Agent-Environment-ID': ENV_ID }
  )
  console.log()
}

main().catch(e => { console.error(e.message); process.exit(1) })
