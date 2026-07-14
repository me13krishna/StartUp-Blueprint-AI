import { config } from 'dotenv'
import axios from 'axios'

config()

const IAM_URL    = process.env.IBM_IAM_URL
const API_KEY    = process.env.WATSONX_API_KEY
const BASE_URL   = process.env.WATSONX_BASE_URL   // https://au-syd.watson-orchestrate.cloud.ibm.com
const AGENT_ID   = process.env.WATSONX_AGENT_ID
const ENV_ID     = process.env.WATSONX_AGENT_ENVIRONMENT_ID
const ORCH_ID    = process.env.WATSONX_ORCHESTRATION_ID
const instanceId = ORCH_ID?.split('_')[1]   // 065900bb-10ad-4885-9578-2aeb3a134ae1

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

async function probe(label, url, method, payload, headers) {
  process.stdout.write('  ' + method + ' ' + label + ' ... ')
  try {
    const res = await (method === 'GET'
      ? axios.get(url, { headers, timeout: 15000 })
      : axios.post(url, payload, { headers, timeout: 15000 }))
    const ct = res.headers['content-type'] || ''
    const isJson = ct.includes('json')
    const preview = isJson
      ? JSON.stringify(res.data).slice(0, 120)
      : String(res.data).slice(0, 60).replace(/\n/g, ' ')
    console.log('HTTP ' + res.status + (isJson ? ' JSON' : ' HTML') + '  ' + preview)
    return { status: res.status, isJson, data: res.data }
  } catch (e) {
    const s = e.response?.status || 'NET'
    const m = e.response?.data ? JSON.stringify(e.response.data).slice(0, 100) : e.message.slice(0, 80)
    console.log('HTTP ' + s + '  ' + m)
    return { status: s, isJson: false, data: null }
  }
}

async function main() {
  console.log('\n  API Endpoint Discovery — watsonx Orchestrate (au-syd)')
  console.log('  Instance ID:', instanceId)
  console.log('  Agent ID   :', AGENT_ID, '\n')

  const token = await getToken()
  console.log('  IAM token: OK\n')

  const auth = {
    Authorization: 'Bearer ' + token,
    'Content-Type': 'application/json',
    'X-Agent-Environment-ID': ENV_ID,
  }
  const chatBody = { agent_id: AGENT_ID, messages: [{ role: 'user', content: 'Hi' }] }
  const sessionBody = {}

  // Probe all known IBM watsonx Orchestrate REST API paths
  const tests = [
    // Documented REST API base paths
    ['GET',  '/api/v1/agents',                          null],
    ['GET',  '/api/v1/chat',                            null],
    ['POST', '/api/v1/chat',                            chatBody],
    ['POST', '/api/v1/agents/' + AGENT_ID + '/chat',   chatBody],

    // With instance scope
    ['GET',  '/instances/' + instanceId + '/api/v1/agents', null],
    ['POST', '/instances/' + instanceId + '/api/v1/chat',   chatBody],

    // Direct API paths
    ['GET',  '/v2/agents',                              null],
    ['POST', '/v2/agents/' + AGENT_ID + '/chat',        chatBody],
    ['GET',  '/v1/agents',                              null],

    // Session-based
    ['POST', '/v1/agents/' + AGENT_ID + '/sessions',   sessionBody],
    ['POST', '/v1/orchestrate/agents/' + AGENT_ID + '/sessions', sessionBody],

    // With instance prefix
    ['POST', '/instances/' + instanceId + '/v1/agents/' + AGENT_ID + '/sessions', sessionBody],
  ]

  console.log('  --- Probing endpoints ---\n')
  for (const [method, path, body] of tests) {
    const result = await probe(path, BASE_URL + path, method, body, auth)
    if (result.isJson) {
      console.log('\n  *** JSON RESPONSE FOUND at:', BASE_URL + path, '***\n')
    }
  }

  console.log('\n  --- Probe complete ---\n')
}

main().catch(e => { console.error(e.message); process.exit(1) })
