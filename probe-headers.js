import { config } from 'dotenv'
import axios from 'axios'

config()

const IAM_URL    = process.env.IBM_IAM_URL
const API_KEY    = process.env.WATSONX_API_KEY
const BASE_URL   = process.env.WATSONX_BASE_URL
const AGENT_ID   = process.env.WATSONX_AGENT_ID
const ENV_ID     = process.env.WATSONX_AGENT_ENVIRONMENT_ID
const ORCH_ID    = process.env.WATSONX_ORCHESTRATION_ID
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

async function tryChat(label, extraHeaders, body) {
  console.log('\n  ── ' + label)
  try {
    const res = await axios.post(
      BASE_URL + '/api/v1/chat',
      body,
      { headers: extraHeaders, timeout: 30000 }
    )
    console.log('  HTTP', res.status, JSON.stringify(res.data).slice(0, 300))
    return res.data
  } catch (e) {
    const s = e.response?.status
    const d = e.response?.data
    console.log('  HTTP', s, JSON.stringify(d))
    return null
  }
}

async function main() {
  console.log('\n  Fine-tuning /api/v1/chat headers...\n')

  const token = await getToken()
  console.log('  token: OK\n')

  const base = {
    Authorization: 'Bearer ' + token,
    'Content-Type': 'application/json',
  }
  const chatBody = { agent_id: AGENT_ID, messages: [{ role: 'user', content: 'Say HELLO only' }] }

  // Try adding different instance/env headers one at a time
  await tryChat('No extra headers',
    base, chatBody)

  await tryChat('+ X-Agent-Environment-ID',
    { ...base, 'X-Agent-Environment-ID': ENV_ID }, chatBody)

  await tryChat('+ X-WXO-Instance-ID (instanceId)',
    { ...base, 'X-Agent-Environment-ID': ENV_ID, 'X-WXO-Instance-ID': instanceId }, chatBody)

  await tryChat('+ IBMInstanceID header',
    { ...base, 'X-Agent-Environment-ID': ENV_ID, 'IBMInstanceID': instanceId }, chatBody)

  // Also try with stream:false explicitly
  await tryChat('+ stream:false in body',
    { ...base, 'X-Agent-Environment-ID': ENV_ID },
    { ...chatBody, stream: false })

  // Try with environment_id in body
  await tryChat('+ environment_id in body',
    { ...base, 'X-Agent-Environment-ID': ENV_ID },
    { ...chatBody, environment_id: ENV_ID })

  // Try env ID as agentEnvironmentId in body
  await tryChat('+ agentEnvironmentId in body',
    { ...base, 'X-Agent-Environment-ID': ENV_ID },
    { ...chatBody, agentEnvironmentId: ENV_ID })

  // Try GET /api/v1/agents to see agent list
  console.log('\n  ── GET /api/v1/agents')
  try {
    const r = await axios.get(BASE_URL + '/api/v1/agents', {
      headers: { ...base, 'X-Agent-Environment-ID': ENV_ID },
      timeout: 15000,
    })
    console.log('  HTTP', r.status, JSON.stringify(r.data).slice(0, 400))
  } catch (e) {
    console.log('  HTTP', e.response?.status, JSON.stringify(e.response?.data).slice(0, 300))
  }

  console.log()
}

main().catch(e => { console.error(e.message); process.exit(1) })
