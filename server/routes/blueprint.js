import { generateBlueprintFromOrchestrate } from '../services/watsonxOrchestrate.js'

const ALLOWED_INDUSTRIES = [
  'SaaS / Software', 'FinTech', 'HealthTech', 'EdTech', 'E-Commerce',
  'AgriTech', 'CleanTech / GreenTech', 'AI / Machine Learning', 'Cybersecurity',
  'Real Estate / PropTech', 'Logistics / Supply Chain', 'Gaming',
  'Media & Entertainment', 'Retail', 'Manufacturing', 'Food & Beverage',
  'Travel & Hospitality', 'HR Tech', 'LegalTech', 'Other',
]

const ALLOWED_STAGES = ['Idea', 'Pre-Seed', 'Seed', 'Series A', 'Growth', 'Scale-Up']

/**
 * POST /api/generate-blueprint
 * Validates input, delegates to watsonx Orchestrate service, returns blueprint JSON.
 */
export async function generateBlueprint(req, res) {
  try {
    const { idea, industry, country, stage, budget } = req.body

    // Input validation
    if (!idea || typeof idea !== 'string' || idea.trim().length < 20) {
      return res.status(400).json({
        error: 'Please provide a detailed startup idea (at least 20 characters).',
      })
    }

    if (idea.trim().length > 5000) {
      return res.status(400).json({
        error: 'Startup idea is too long. Please keep it under 5000 characters.',
      })
    }

    if (!industry || !ALLOWED_INDUSTRIES.includes(industry)) {
      return res.status(400).json({ error: 'Please select a valid industry.' })
    }

    if (!country || typeof country !== 'string' || country.trim().length < 2) {
      return res.status(400).json({ error: 'Please provide a valid country.' })
    }

    if (!stage || !ALLOWED_STAGES.includes(stage)) {
      return res.status(400).json({ error: 'Please select a valid startup stage.' })
    }

    if (!budget || typeof budget !== 'string') {
      return res.status(400).json({ error: 'Please select a budget range.' })
    }

    console.log(`[Blueprint] Generating for: "${idea.slice(0, 60)}..." | ${industry} | ${country} | ${stage}`)

    const blueprint = await generateBlueprintFromOrchestrate({
      idea: idea.trim(),
      industry,
      country: country.trim(),
      stage,
      budget,
    })

    console.log('[Blueprint] Successfully generated blueprint.')

    return res.status(200).json({
      success: true,
      blueprint,
      generatedAt: new Date().toISOString(),
    })
  } catch (err) {
    console.error('[Blueprint] Error:', err.message)

    const statusCode = err.message.includes('authentication') ? 401
      : err.message.includes('rate limit') ? 429
      : err.message.includes('timed out') ? 504
      : 500

    return res.status(statusCode).json({
      success: false,
      error: err.message,
    })
  }
}
