import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'
import dotenv from 'dotenv'

// Load .env from project root — works regardless of cwd
const __dirname = dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: resolve(__dirname, '../../.env') })

/**
 * IBM watsonx.ai Service
 *
 * Architecture note:
 * ─────────────────────────────────────────────────────────────────────────────
 * The watsonx Orchestrate "Embed on website" snippet (wxoLoader.js) uses
 * browser-based IBM Cloud SSO sessions for multi-tenant routing. This makes
 * it browser-only — it cannot be called server-to-server with a plain API key.
 *
 * The correct IBM-supported approach for server-to-server AI calls is:
 *   IBM watsonx.ai REST API  →  POST /ml/v1/text/generation
 *   (same IBM account, same API key, requires a watsonx.ai Project ID)
 *
 * Full flow:
 *  1. Exchange IBM Cloud API key → IAM Bearer token (cached for 1 hour).
 *  2. POST a structured JSON-returning prompt to the foundation model.
 *  3. Extract and validate the JSON blueprint from the response.
 *  4. Retry up to 3 times with exponential backoff on transient failures.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import axios from 'axios'

const IAM_URL    = process.env.IBM_IAM_URL    || 'https://iam.cloud.ibm.com/identity/token'
const API_KEY    = process.env.WATSONX_API_KEY
const PROJECT_ID = process.env.WATSONX_PROJECT_ID
const REGION     = process.env.WATSONX_REGION || 'us-south'
const MODEL_ID   = process.env.WATSONX_MODEL_ID || 'ibm/granite-13b-chat-v2'

const WXAI_ENDPOINT = `https://${REGION}.ml.cloud.ibm.com/ml/v1/text/generation?version=2023-05-29`

// IAM token cache — avoids an extra round-trip on every blueprint request
let cachedToken    = null
let tokenExpiresAt = null

// ─── IAM Token ────────────────────────────────────────────────────────────────

async function getIAMToken() {
  const now = Date.now()
  if (cachedToken && tokenExpiresAt && now < tokenExpiresAt - 60_000) {
    return cachedToken
  }

  const body = new URLSearchParams({
    grant_type: 'urn:ibm:params:oauth:grant-type:apikey',
    apikey: API_KEY,
  })

  const res = await axios.post(IAM_URL, body.toString(), {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    timeout: 15_000,
  })

  cachedToken    = res.data.access_token
  tokenExpiresAt = now + (res.data.expires_in || 3600) * 1000
  return cachedToken
}

// ─── Prompt ───────────────────────────────────────────────────────────────────

function buildPrompt(idea, industry, country, stage, budget) {
  // <|system|>…<|user|>…<|assistant|> format works with both Granite and Llama 3
  return `<|system|>
You are an expert startup business consultant and strategist. When given a startup idea with context, you generate a complete and detailed startup business blueprint as a single valid JSON object. You respond with ONLY valid JSON — no markdown, no code fences, no text outside the JSON object.
<|user|>
Generate a comprehensive startup blueprint JSON for:

Idea: ${idea}
Industry: ${industry}
Country: ${country}
Stage: ${stage}
Budget: ${budget}

Return ONLY this JSON structure with all fields fully populated (replace every placeholder with real, specific, detailed content):

{"executiveSummary":"<3-4 sentence executive overview>","problemStatement":"<detailed problem description>","solution":"<detailed solution description>","targetCustomers":{"primarySegment":"<primary segment>","secondarySegment":"<secondary segment>","customerPersona":"<detailed persona>","estimatedMarketSize":"<TAM/SAM/SOM>"},"marketResearch":{"marketSize":"<USD amount>","growthRate":"<% per year>","keyTrends":["<trend1>","<trend2>","<trend3>"],"marketOpportunity":"<opportunity narrative>"},"competitorAnalysis":[{"name":"<competitor>","strength":"<strength>","weakness":"<weakness>","differentiator":"<our differentiator>"},{"name":"<competitor2>","strength":"<strength>","weakness":"<weakness>","differentiator":"<our differentiator>"},{"name":"<competitor3>","strength":"<strength>","weakness":"<weakness>","differentiator":"<our differentiator>"}],"businessModelCanvas":{"valuePropositions":["<vp1>","<vp2>"],"customerSegments":["<seg1>","<seg2>"],"channels":["<ch1>","<ch2>"],"customerRelationships":["<rel1>"],"revenueStreams":["<rs1>","<rs2>"],"keyResources":["<res1>","<res2>"],"keyActivities":["<act1>","<act2>"],"keyPartnerships":["<par1>"],"costStructure":["<cost1>","<cost2>"]},"revenueModel":{"primaryModel":"<model name>","pricingStrategy":"<pricing details>","revenueStreams":["<stream1>","<stream2>"],"projectedRevenue":{"year1":"<USD>","year2":"<USD>","year3":"<USD>"},"breakEvenPoint":"<month/year>"},"marketingStrategy":{"channels":["<ch1>","<ch2>","<ch3>"],"contentStrategy":"<content approach>","socialMedia":["<platform1>","<platform2>"],"seoStrategy":"<seo approach>","paidAdvertising":"<paid ads plan>","partnerships":"<partnership approach>"},"goToMarketStrategy":{"launchPhase":"<phase 1 plan>","growthPhase":"<phase 2 plan>","scalePhase":"<phase 3 plan>","keyMilestones":["<milestone1>","<milestone2>","<milestone3>"]},"estimatedBudget":{"total":"<total USD>","breakdown":[{"category":"Product Development","amount":"<USD>","percentage":"<pct>%"},{"category":"Marketing","amount":"<USD>","percentage":"<pct>%"},{"category":"Operations","amount":"<USD>","percentage":"<pct>%"},{"category":"Team/Salaries","amount":"<USD>","percentage":"<pct>%"},{"category":"Legal & Compliance","amount":"<USD>","percentage":"<pct>%"}]},"fundingOpportunities":[{"type":"<type>","description":"<description>","suitability":"<suitability>","avgAmount":"<amount>"},{"type":"<type2>","description":"<description>","suitability":"<suitability>","avgAmount":"<amount>"}],"governmentSchemes":[{"name":"<scheme name>","country":"${country}","description":"<description>","eligibility":"<eligibility>","benefit":"<benefit>"},{"name":"<scheme2>","country":"${country}","description":"<description>","eligibility":"<eligibility>","benefit":"<benefit>"}],"legalRequirements":{"businessStructure":"<structure>","registrations":["<reg1>","<reg2>"],"licenses":["<lic1>"],"intellectualProperty":"<IP strategy>","compliance":["<comp1>","<comp2>"]},"technologyStack":{"frontend":["<tech1>","<tech2>"],"backend":["<tech1>","<tech2>"],"database":["<db1>"],"cloud":["<cloud1>"],"thirdPartyAPIs":["<api1>","<api2>"],"devTools":["<tool1>","<tool2>"]},"swotAnalysis":{"strengths":["<s1>","<s2>","<s3>"],"weaknesses":["<w1>","<w2>","<w3>"],"opportunities":["<o1>","<o2>","<o3>"],"threats":["<t1>","<t2>","<t3>"]},"roadmap90Days":{"days1to30":{"title":"Month 1 — Foundation","tasks":["<task1>","<task2>","<task3>","<task4>"]},"days31to60":{"title":"Month 2 — Build","tasks":["<task1>","<task2>","<task3>","<task4>"]},"days61to90":{"title":"Month 3 — Launch","tasks":["<task1>","<task2>","<task3>","<task4>"]}},"riskAnalysis":[{"risk":"<risk1>","probability":"High","impact":"High","mitigation":"<mitigation>"},{"risk":"<risk2>","probability":"Medium","impact":"High","mitigation":"<mitigation>"},{"risk":"<risk3>","probability":"Low","impact":"Medium","mitigation":"<mitigation>"}],"actionPlan":{"immediateActions":["<action1>","<action2>","<action3>"],"shortTermGoals":["<goal1>","<goal2>","<goal3>"],"longTermVision":"<3-5 year vision>","successMetrics":["<metric1>","<metric2>","<metric3>"]}}
<|assistant|>
`
}

// ─── watsonx.ai Call ──────────────────────────────────────────────────────────

async function callWatsonxAI(prompt, token) {
  const res = await axios.post(
    WXAI_ENDPOINT,
    {
      model_id:   MODEL_ID,
      input:      prompt,
      project_id: PROJECT_ID,
      parameters: {
          max_new_tokens:     8096,
          min_new_tokens:     500,
          temperature:        0.2,
          top_p:              0.85,
          repetition_penalty: 1.05,
        },
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      timeout: 120_000,
    }
  )
  return res.data
}

// ─── Response Parser ──────────────────────────────────────────────────────────

/**
 * Attempts to repair and parse potentially malformed JSON from the model.
 * Handles: trailing commas, truncated output, unescaped characters.
 */
function repairAndParse(jsonStr) {
  let s = jsonStr.trim()

  // 1. Remove trailing commas before } or ]
  s = s.replace(/,\s*([}\]])/g, '$1')

  // 2. If the JSON is truncated (model hit max_new_tokens), close all open structures
  try {
    return JSON.parse(s)
  } catch {
    // Count unclosed braces and brackets
    let braces   = 0
    let brackets = 0
    let inString = false
    let escape   = false

    for (const ch of s) {
      if (escape)          { escape = false; continue }
      if (ch === '\\')     { escape = true;  continue }
      if (ch === '"')      { inString = !inString; continue }
      if (inString)        continue
      if (ch === '{')      braces++
      else if (ch === '}') braces--
      else if (ch === '[') brackets++
      else if (ch === ']') brackets--
    }

    // If we ended inside a string, close it
    if (inString) s += '"'

    // Close any open arrays/objects
    while (brackets > 0) { s += ']'; brackets-- }
    while (braces   > 0) { s += '}'; braces--   }

    // Remove trailing commas again after our additions
    s = s.replace(/,\s*([}\]])/g, '$1')

    return JSON.parse(s)
  }
}

function parseResponse(data) {
  // Text generation: { results: [{ generated_text: "..." }] }
  let raw = data?.results?.[0]?.generated_text || ''

  if (!raw && typeof data === 'string') raw = data

  if (!raw) {
    console.error('[WatsonX] Unexpected response shape:', JSON.stringify(data).slice(0, 300))
    throw new Error('No generated text in watsonx.ai response. Check server logs.')
  }

  // Strip markdown fences the model may have added
  const cleaned = raw
    .replace(/^```json\s*/im, '')
    .replace(/^```\s*/im,     '')
    .replace(/\s*```\s*$/im,  '')
    .trim()

  // Locate the JSON object boundaries
  const start = cleaned.indexOf('{')
  const end   = cleaned.lastIndexOf('}')

  if (start === -1) {
    throw new Error('The model did not return any JSON. Please try generating again.')
  }

  // Use end+1 if } found, otherwise try to repair truncated JSON
  const jsonCandidate = end > start
    ? cleaned.slice(start, end + 1)
    : cleaned.slice(start)

  return repairAndParse(jsonCandidate)
}

// ─── Main Export ──────────────────────────────────────────────────────────────

export async function generateBlueprintFromOrchestrate({ idea, industry, country, stage, budget }) {
  // Validate config before attempting API call
  if (!API_KEY) {
    throw new Error('WATSONX_API_KEY is not set in .env')
  }
  if (!PROJECT_ID || PROJECT_ID === 'your_watsonx_project_id_here') {
    throw new Error(
      'WATSONX_PROJECT_ID is not set in .env. ' +
      'Create a project at dataplatform.cloud.ibm.com, then copy its Project ID.'
    )
  }

  const maxRetries = 3
  let lastError

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      console.log(`[WatsonX] Attempt ${attempt}: calling ${MODEL_ID} on ${REGION}...`)

      const token     = await getIAMToken()
      const prompt    = buildPrompt(idea, industry, country, stage, budget)
      const response  = await callWatsonxAI(prompt, token)
      const blueprint = parseResponse(response)

      console.log('[WatsonX] Blueprint generated successfully.')
      return blueprint

    } catch (err) {
      lastError = err
      console.error(`[WatsonX] Attempt ${attempt}/${maxRetries} failed:`, err.message)

      if (attempt < maxRetries) {
        const delay = Math.pow(2, attempt) * 1000
        console.log(`[WatsonX] Retrying in ${delay / 1000}s...`)
        await new Promise(r => setTimeout(r, delay))
      }
    }
  }

  // Surface clear, actionable error messages
  const status = lastError?.response?.status
  const errData = JSON.stringify(lastError?.response?.data || '')

  if (status === 401 || status === 403) {
    throw new Error('IBM watsonx.ai: Authentication failed. Verify WATSONX_API_KEY in .env.')
  }
  if (status === 404 || errData.includes('model_id')) {
    throw new Error(
      `IBM watsonx.ai: Model "${MODEL_ID}" not found. ` +
      'Try setting WATSONX_MODEL_ID=ibm/granite-13b-chat-v2 in .env'
    )
  }
  if (errData.includes('project_id')) {
    throw new Error(
      'IBM watsonx.ai: Invalid WATSONX_PROJECT_ID. ' +
      'Go to dataplatform.cloud.ibm.com → your project → Manage → General → copy Project ID.'
    )
  }
  if (status === 429) {
    throw new Error('IBM watsonx.ai: Rate limit exceeded. Please wait a moment and try again.')
  }
  if (lastError?.code === 'ECONNABORTED') {
    throw new Error('IBM watsonx.ai: Request timed out. Please try again.')
  }

  throw new Error(lastError?.message || 'Failed to generate blueprint from IBM watsonx.ai.')
}
