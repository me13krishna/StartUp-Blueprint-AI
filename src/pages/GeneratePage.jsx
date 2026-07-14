import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles, ChevronDown, Rocket, AlertCircle, RefreshCw,
  Lightbulb, Globe, BarChart3, DollarSign, ArrowRight, Info,
  CheckCircle2, Zap,
} from 'lucide-react'
import { useBlueprint } from '../hooks/useBlueprint'
import { LoadingExperience } from '../components/LoadingExperience'
import { BlueprintDashboard } from '../components/BlueprintDashboard'

/* ── Option data ────────────────────────────────── */
const INDUSTRIES = [
  'SaaS / Software', 'FinTech', 'HealthTech', 'EdTech', 'E-Commerce',
  'AgriTech', 'CleanTech / GreenTech', 'AI / Machine Learning', 'Cybersecurity',
  'Real Estate / PropTech', 'Logistics / Supply Chain', 'Gaming',
  'Media & Entertainment', 'Retail', 'Manufacturing', 'Food & Beverage',
  'Travel & Hospitality', 'HR Tech', 'LegalTech', 'Other',
]

const STAGES = ['Idea', 'Pre-Seed', 'Seed', 'Series A', 'Growth', 'Scale-Up']

const BUDGETS = [
  'Under $5,000', '$5,000 – $25,000', '$25,000 – $100,000',
  '$100,000 – $500,000', '$500,000 – $1M', 'Over $1M',
]

const COUNTRIES = [
  'United States', 'United Kingdom', 'India', 'Canada', 'Australia',
  'Germany', 'France', 'Singapore', 'UAE', 'Brazil', 'South Africa',
  'Japan', 'South Korea', 'Netherlands', 'Sweden', 'Israel', 'Other',
]

const EXAMPLE_IDEAS = [
  {
    label: '💰 FinTech',
    text: 'An AI-powered personal finance app that analyzes spending patterns and provides actionable savings recommendations for millennials struggling with student debt.',
  },
  {
    label: '🏭 B2B SaaS',
    text: 'A B2B SaaS platform that uses computer vision to automate quality control inspections in manufacturing plants, reducing defect rates and labor costs by 60%.',
  },
  {
    label: '📚 EdTech',
    text: 'An edtech platform connecting rural students in developing countries with certified tutors via low-bandwidth video, focused on STEM subjects and career guidance.',
  },
]

/* ── SelectField sub-component ──────────────────── */
function SelectField({ label, value, onChange, options, placeholder, icon: Icon, required }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
        <Icon className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0" />
        {label}
        {required && <span className="text-rose-400 text-xs ml-0.5">*</span>}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={e => onChange(e.target.value)}
          className={`input-field appearance-none pr-10 cursor-pointer ${
            value ? 'text-gray-900 dark:text-gray-100' : 'text-gray-400 dark:text-gray-500'
          }`}
        >
          <option value="">{placeholder}</option>
          {options.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        {value && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none hidden">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
        )}
      </div>
    </div>
  )
}

/* ── Main page component ────────────────────────── */
export function GeneratePage() {
  const [idea, setIdea] = useState('')
  const [industry, setIndustry] = useState('')
  const [country, setCountry] = useState('')
  const [stage, setStage] = useState('')
  const [budget, setBudget] = useState('')
  const [formError, setFormError] = useState('')

  const { blueprint, isLoading, error, completedSteps, activeStep, loadingSteps, generate, reset } = useBlueprint()

  const charCount = idea.length
  const isIdeaValid = charCount >= 20
  const completedFields = [isIdeaValid, !!industry, !!country, !!stage, !!budget].filter(Boolean).length
  const formComplete = completedFields === 5

  const handleGenerate = async () => {
    setFormError('')
    if (!idea.trim() || idea.trim().length < 20) {
      setFormError('Please describe your startup idea in at least 20 characters.')
      return
    }
    if (!industry) { setFormError('Please select an industry.'); return }
    if (!country)  { setFormError('Please select a country.'); return }
    if (!stage)    { setFormError('Please select a startup stage.'); return }
    if (!budget)   { setFormError('Please select a budget range.'); return }
    await generate({ idea, industry, country, stage, budget })
  }

  const handleStartOver = () => {
    reset()
    setIdea('')
    setIndustry('')
    setCountry('')
    setStage('')
    setBudget('')
    setFormError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  /* ── Conditional renders ── */
  if (blueprint && !isLoading) {
    return <BlueprintDashboard blueprint={blueprint} onStartOver={handleStartOver} />
  }
  if (isLoading) {
    return <LoadingExperience steps={loadingSteps} completedSteps={completedSteps} activeStep={activeStep} />
  }

  /* ── Form UI ── */
  return (
    <div className="min-h-screen pt-20 pb-16 hero-gradient">
      {/* Background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="orb orb-indigo w-[500px] h-[500px] -top-48 -right-48 opacity-40" />
        <div className="orb orb-violet w-[400px] h-[400px] bottom-0 -left-32 opacity-30" />
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6">

        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 badge-indigo mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            IBM watsonx AI
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-3"
            style={{ letterSpacing: '-0.035em' }}
          >
            Generate Your{' '}
            <span className="gradient-text">Blueprint</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg font-light leading-relaxed">
            Describe your idea in detail to get the most personalised blueprint possible.
          </p>
        </motion.div>

        {/* Form card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="glass-card p-6 md:p-8 space-y-7"
        >

          {/* ── Idea Textarea ── */}
          <div className="flex flex-col gap-1.5">
            <label className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
              <Lightbulb className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
              Your Startup Idea
              <span className="text-rose-400 text-xs ml-0.5">*</span>
            </label>
            <div className="relative">
              <textarea
                value={idea}
                onChange={e => setIdea(e.target.value)}
                placeholder="Describe your startup idea in detail. What problem does it solve? Who are your target customers? What makes your solution unique?"
                rows={6}
                maxLength={5000}
                className="input-field resize-none leading-relaxed"
              />
              {/* Char count badge */}
              <div className="absolute bottom-3 right-3">
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full transition-all ${
                  charCount === 0
                    ? 'text-gray-300 dark:text-gray-600'
                    : charCount < 20
                    ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400'
                    : 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
                }`}>
                  {charCount}/5000
                </span>
              </div>
            </div>
            <AnimatePresence>
              {charCount > 0 && charCount < 20 && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex items-center gap-1.5 text-xs text-amber-500 dark:text-amber-400"
                >
                  <Info className="w-3 h-3 flex-shrink-0" />
                  Add at least {20 - charCount} more characters for better results
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* ── Example ideas ── */}
          <div>
            <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2.5">
              Try an example:
            </p>
            <div className="flex flex-col gap-2">
              {EXAMPLE_IDEAS.map((ex, i) => (
                <motion.button
                  key={i}
                  onClick={() => setIdea(ex.text)}
                  whileHover={{ x: 2 }}
                  className="text-left px-4 py-3 rounded-xl text-xs text-gray-500 dark:text-gray-400
                    border border-dashed border-gray-200 dark:border-gray-700
                    hover:border-indigo-300 dark:hover:border-indigo-700
                    hover:bg-indigo-50/50 dark:hover:bg-indigo-900/10
                    hover:text-indigo-700 dark:hover:text-indigo-300
                    transition-all duration-150 leading-relaxed group"
                >
                  <span className="font-semibold text-gray-500 dark:text-gray-400 group-hover:text-indigo-500 mr-2">
                    {ex.label}
                  </span>
                  {ex.text.slice(0, 90)}…
                </motion.button>
              ))}
            </div>
          </div>

          {/* ── Divider ── */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-100 dark:border-gray-700/50" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white dark:bg-gray-800 px-3 text-xs text-gray-400 dark:text-gray-500 font-medium">
                Configure your startup context
              </span>
            </div>
          </div>

          {/* ── Dropdowns ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SelectField
              label="Industry" value={industry} onChange={setIndustry}
              options={INDUSTRIES} placeholder="Select industry"
              icon={BarChart3} required
            />
            <SelectField
              label="Country / Market" value={country} onChange={setCountry}
              options={COUNTRIES} placeholder="Select country"
              icon={Globe} required
            />
            <SelectField
              label="Startup Stage" value={stage} onChange={setStage}
              options={STAGES} placeholder="Select stage"
              icon={Rocket} required
            />
            <SelectField
              label="Available Budget" value={budget} onChange={setBudget}
              options={BUDGETS} placeholder="Select budget"
              icon={DollarSign} required
            />
          </div>

          {/* ── Progress bar ── */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-gray-400 dark:text-gray-500 font-medium">
              <span>Form completion</span>
              <span className={completedFields === 5 ? 'text-emerald-500 font-semibold' : ''}>
                {completedFields} / 5 {completedFields === 5 ? '✓ Ready' : 'fields'}
              </span>
            </div>
            <div className="h-1.5 bg-gray-100 dark:bg-gray-700/50 rounded-full overflow-hidden">
              <motion.div
                className={`h-full rounded-full transition-all duration-300 ${
                  completedFields === 5
                    ? 'bg-gradient-to-r from-emerald-400 to-teal-500'
                    : 'bg-gradient-to-r from-violet-500 to-indigo-500'
                }`}
                animate={{ width: `${(completedFields / 5) * 100}%` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </div>
          </div>

          {/* ── Error message ── */}
          <AnimatePresence>
            {(formError || error) && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="flex items-start gap-3 p-4 rounded-xl
                  bg-rose-50 dark:bg-rose-900/20
                  border border-rose-200 dark:border-rose-800/40"
              >
                <AlertCircle className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-rose-700 dark:text-rose-300">
                    Something went wrong
                  </p>
                  <p className="text-xs text-rose-600 dark:text-rose-400 mt-0.5 leading-relaxed">
                    {formError || error}
                  </p>
                  {error && (
                    <button
                      onClick={() => { reset(); setFormError('') }}
                      className="flex items-center gap-1 mt-2 text-xs text-rose-500 hover:text-rose-700 dark:hover:text-rose-300 font-semibold transition-colors"
                    >
                      <RefreshCw className="w-3 h-3" /> Try Again
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Generate Button ── */}
          <div className="space-y-3">
            <motion.button
              whileHover={formComplete ? { scale: 1.015 } : {}}
              whileTap={formComplete ? { scale: 0.985 } : {}}
              onClick={handleGenerate}
              disabled={isLoading}
              className={`w-full py-4 rounded-2xl text-base font-bold flex items-center justify-center gap-3 transition-all duration-300 ${
                formComplete
                  ? 'btn-primary shadow-xl shadow-indigo-500/25'
                  : 'bg-gray-100 dark:bg-gray-700/60 text-gray-400 dark:text-gray-500 cursor-not-allowed'
              }`}
            >
              <Sparkles className={`w-5 h-5 ${formComplete ? '' : 'opacity-50'}`} />
              Generate My Startup Blueprint
              <ArrowRight className={`w-5 h-5 ${formComplete ? '' : 'opacity-50'}`} />
            </motion.button>

            <p className="text-center text-xs text-gray-400 dark:text-gray-500">
              <Zap className="inline w-3 h-3 mr-1 mb-0.5 text-amber-400" />
              Generation takes ~60 seconds · Powered by IBM watsonx AI
            </p>
          </div>
        </motion.div>

        {/* Trust strip below card */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-5 text-xs text-gray-400 dark:text-gray-500"
        >
          {['No account needed', 'Free to use', '19 blueprint sections', 'PDF export'].map(item => (
            <span key={item} className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
