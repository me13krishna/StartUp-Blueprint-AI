import axios from 'axios'
import { config } from 'dotenv'

config()

const HOST       = 'https://au-syd.watson-orchestrate.cloud.ibm.com'
const AGENT_ID   = '7a015393-2067-41eb-8b8f-76f6c78d4a3d'
const API_KEY    = process.env.WATSONX_API_KEY
const IAM_URL    = process.env.IBM_IAM_URL

async function getToken() {
  const body = new URLSearchParams({ grant_type: 'urn:ibm:params:oauth:grant-type:apikey', apikey: API_KEY })
  const r = await axios.post(IAM_URL, body.toString(), {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, timeout: 15000,
  })
  return r.data.access_token
}

async function probe(label, method, url, payload, headers) {
  process.stdout.write('  ' + method + ' ' + label + '\n      -> ')
  try {
    const r = method === 'GET'
      ? await axios.get(url, { headers, timeout: 20000 })
      : await axios.post(url, payload, { headers, timeout: 20000 })
    const ct = r.headers['content-type'] || ''
    const isJson = ct.includes('json')
    const body = isJson ? JSON.stringify(r.data).slice(0, 200) : String(r.data).slice(0, 80).replace(/\n/g,' ')
    console.log('HTTP ' + r.status + (isJson ? ' [JSON]' : ' [HTML]') + '  ' + body)
    return { ok: true, status: r.status, isJson, data: r.data }
  } catch(e) {
    const s = e.response?.status || 'NET'
    const d = e.response?.data ? JSON.stringify(e.response.data).slice(0, 180) : e.message.slice(0,100)
    console.log('HTTP ' + s + '  ' + d)
    return { ok: false, status: s }
  }
}

async function main() {
  console.log('\n  Deep API discovery using loader-revealed base URLs\n')
  const token = await getToken()
  console.log('  Token: OK\n')

  const auth = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }
  const chatMsg = { agent_id: AGENT_ID, messages: [{ role: 'user', content: 'Hi' }] }
  const sessionBody = {}

  // Base URLs revealed by the loader config
  const bases = [
    HOST + '/v1',                                    // catalog_server_url
    HOST + '/mfe_home_archer/api/v1',                // wxo_domain_url
    HOST + '/mfe_builder/api/v1',                    // wxo_builder_url
    HOST + '/api/v1',                                // standard
  ]

  console.log('  ── 1. GET /agents and /chat from each base:\n')
  for (const base of bases) {
    await probe('GET ' + base + '/agents',       'GET',  base + '/agents',       null,      auth)
    await probe('POST ' + base + '/chat',        'POST', base + '/chat',         chatMsg,   auth)
    await probe('POST ' + base + '/agent/chat',  'POST', base + '/agent/chat',   chatMsg,   auth)
    console.log()
  }

  console.log('  ── 2. Session-based paths:\n')
  const sessionBases = [
    HOST + '/v1/agents/' + AGENT_ID + '/sessions',
    HOST + '/mfe_home_archer/api/v1/agents/' + AGENT_ID + '/sessions',
    HOST + '/api/v1/agents/' + AGENT_ID + '/sessions',
  ]
  for (const url of sessionBases) {
    await probe(url, 'POST', url, sessionBody, auth)
    console.log()
  }

  console.log('  ── 3. Try GET /v1/agents list:\n')
  const r = await probe(HOST + '/v1/agents', 'GET', HOST + '/v1/agents', null, auth)
  if (r.ok && r.isJson) {
    console.log('\n  AGENTS LIST:', JSON.stringify(r.data).slice(0, 400))
  }
  console.log()
}

main().catch(e => { console.error(e.message); process.exit(1) })
