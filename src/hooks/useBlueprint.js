import { useState, useCallback } from 'react'
import { generateBlueprintAPI } from '../services/blueprintApi.js'

const LOADING_STEPS = [
  { id: 'understanding', label: 'Understanding Startup Idea', duration: 1200 },
  { id: 'researching', label: 'Researching Market Landscape', duration: 1400 },
  { id: 'competitors', label: 'Finding Key Competitors', duration: 1300 },
  { id: 'revenue', label: 'Planning Revenue Models', duration: 1200 },
  { id: 'swot', label: 'Running SWOT Analysis', duration: 1100 },
  { id: 'schemes', label: 'Searching Government Schemes', duration: 1400 },
  { id: 'budget', label: 'Allocating Budget Breakdown', duration: 1200 },
  { id: 'roadmap', label: 'Building 90-Day Roadmap', duration: 1300 },
  { id: 'finalizing', label: 'Finalizing Blueprint', duration: 1000 },
]

export function useBlueprint() {
  const [blueprint, setBlueprint] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [completedSteps, setCompletedSteps] = useState([])
  const [activeStep, setActiveStep] = useState(null)

  const simulateLoadingSteps = useCallback(async (totalDuration) => {
    // Distribute steps across ~80% of expected total duration
    const stepTime = (totalDuration * 0.75) / LOADING_STEPS.length

    for (let i = 0; i < LOADING_STEPS.length; i++) {
      const step = LOADING_STEPS[i]
      setActiveStep(step.id)
      await new Promise(resolve => setTimeout(resolve, stepTime))
      setCompletedSteps(prev => [...prev, step.id])
    }
    setActiveStep(null)
  }, [])

  const generate = useCallback(async ({ idea, industry, country, stage, budget }) => {
    setIsLoading(true)
    setError(null)
    setBlueprint(null)
    setCompletedSteps([])
    setActiveStep(LOADING_STEPS[0].id)

    // Start loading step simulation alongside the API call
    const ESTIMATED_DURATION = 45_000 // 45 seconds estimated
    const loadingPromise = simulateLoadingSteps(ESTIMATED_DURATION)

    try {
      const [result] = await Promise.all([
        generateBlueprintAPI({ idea, industry, country, stage, budget }),
        loadingPromise,
      ])

      // Mark all steps complete
      setCompletedSteps(LOADING_STEPS.map(s => s.id))
      setActiveStep(null)

      // Brief pause to show completion before rendering blueprint
      await new Promise(resolve => setTimeout(resolve, 500))

      setBlueprint(result)
    } catch (err) {
      setError(err.message)
      setCompletedSteps([])
      setActiveStep(null)
    } finally {
      setIsLoading(false)
    }
  }, [simulateLoadingSteps])

  const reset = useCallback(() => {
    setBlueprint(null)
    setError(null)
    setCompletedSteps([])
    setActiveStep(null)
    setIsLoading(false)
  }, [])

  return {
    blueprint,
    isLoading,
    error,
    completedSteps,
    activeStep,
    loadingSteps: LOADING_STEPS,
    generate,
    reset,
  }
}
