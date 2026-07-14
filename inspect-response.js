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

async function main() {
  console.log('\n  Inspecting /instances/{id}/v1/chat response shape...\n')

  const token = await getToken()
  console.log('  IAM token: OK\n')

  const endpoint = BASE_URL + '/instances/' + instanceId + '/v1/chat'
  console.log('  Endpoint:', endpoint)
  console.log('  Sending short prompt: "Reply with only the word: HELLO"\n')

  try {
    const res = await axios.post(
      endpoint,
      {
        agent_id: AGENT_ID,
        messages: [{ role: 'user', content: 'Reply with only the word: HELLO' }],
      },
      {
        headers: {
          Authorization: 'Bearer ' + token,
          'Content-Type': 'application/json',
          'X-Agent-Environment-ID': ENV_ID,
        },
        timeout: 60000,
        // Get raw response as a Buffer to inspect the stream
        responseType: 'text',
      }
    )

    console.log('  HTTP status:', res.status)
    console.log('  Content-Type:', res.headers['content-type'])
    console.log('\n  RAW response (first 1200 chars):')
    console.log('  ---')
    console.log(String(res.data).slice(0, 1200))
    console.log('  ---\n')

    // Try to find JSON chunks (SSE / NDJSON format)
    const raw = String(res.data)
    const lines = raw.split('\n').filter(l => l.trim())
    console.log('  Total lines:', lines.length)
    console.log('  First 5 lines:')
    lines.slice(0, 5).forEach((l, i) => console.log('    [' + i + ']', l.slice(0, 120)))

  } catch (e) {
    console.log('  ERROR HTTP', e.response?.status, e.response?.data || e.message)
  }

  console.log()
}

main().catch(e => { console.error(e.message); process.exit(1) })
