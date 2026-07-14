import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, Loader2, Sparkles, Zap } from 'lucide-react'

export function LoadingExperience({ steps, completedSteps, activeStep }) {
  const progress = Math.round((completedSteps.length / steps.length) * 100)

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-16 hero-gradient">

      {/* Background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="orb orb-indigo w-[500px] h-[500px] -top-48 -right-48 opacity-30" />
        <div className="orb orb-violet w-[400px] h-[400px] bottom-0 -left-32 opacity-25" />
      </div>

      <div className="max-w-sm w-full">

        {/* ── Animated logo ring ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-10"
        >
          <div className="relative w-28 h-28 mx-auto mb-6">
            {/* Outer pulsing ring */}
            <div className="absolute inset-0 rounded-full bg-indigo-500/10 animate-ping" style={{ animationDuration: '2.5s' }} />

            {/* SVG progress ring */}
            <svg className="absolute inset-0 w-28 h-28 -rotate-90" viewBox="0 0 112 112">
              {/* Track */}
              <circle
                cx="56" cy="56" r="50"
                fill="none" strokeWidth="3"
                className="text-gray-100 dark:text-gray-800" stroke="currentColor"
              />
              {/* Progress arc */}
              <motion.circle
                cx="56" cy="56" r="50"
                fill="none" stroke="url(#loadRingGrad)" strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray={314}
                animate={{ strokeDashoffset: 314 - (314 * progress) / 100 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />
              <defs>
                <linearGradient id="loadRingGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop stopColor="#7c3aed" />
                  <stop offset="1" stopColor="#4f46e5" />
                </linearGradient>
              </defs>
            </svg>

            {/* Center icon */}
            <div className="absolute inset-4 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-2xl shadow-indigo-500/30">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              >
                <Sparkles className="w-8 h-8 text-white" />
              </motion.div>
            </div>

            {/* Progress percentage in ring notch */}
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-700 rounded-full px-2 py-0.5 shadow-sm">
              <span className="text-[11px] font-bold gradient-text">{progress}%</span>
            </div>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-xl font-bold text-gray-900 dark:text-white mb-2"
            style={{ letterSpacing: '-0.02em' }}
          >
            Building Your Blueprint
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed"
          >
            IBM watsonx AI is crafting your personalised startup plan…
          </motion.p>
        </motion.div>

        {/* ── Steps list ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card p-5 space-y-1.5 mb-5"
        >
          {steps.map((step, i) => {
            const done   = completedSteps.includes(step.id)
            const active = activeStep === step.id

            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-300 ${
                  active
                    ? 'bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-200/60 dark:border-indigo-700/40 shadow-sm'
                    : done
                    ? 'bg-emerald-50/50 dark:bg-emerald-900/10'
                    : ''
                }`}
              >
                {/* Status icon */}
                <div className="w-5 h-5 flex-shrink-0">
                  <AnimatePresence mode="wait">
                    {done ? (
                      <motion.div
                        key="done"
                        initial={{ scale: 0, rotate: -90 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                      >
                        <CheckCircle className="w-5 h-5 text-emerald-500" />
                      </motion.div>
                    ) : active ? (
                      <motion.div key="spin" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <Loader2 className="w-5 h-5 text-indigo-500 animate-spin" />
                      </motion.div>
                    ) : (
                      <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <div className="w-5 h-5 rounded-full border-2 border-gray-200 dark:border-gray-700" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Step label */}
                <span className={`text-sm font-medium transition-colors duration-200 flex-1 truncate ${
                  done
                    ? 'text-emerald-700 dark:text-emerald-400 line-through opacity-55'
                    : active
                    ? 'text-indigo-700 dark:text-indigo-300'
                    : 'text-gray-400 dark:text-gray-500'
                }`}>
                  {step.label}
                </span>

                {/* Active pulse dots */}
                {active && (
                  <motion.div
                    className="flex gap-0.5 flex-shrink-0"
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                  >
                    {[0, 1, 2].map(j => (
                      <div key={j} className="w-1 h-1 rounded-full bg-indigo-400" />
                    ))}
                  </motion.div>
                )}
              </motion.div>
            )
          })}
        </motion.div>

        {/* ── Progress bar ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-2"
        >
          <div className="flex justify-between items-center text-xs text-gray-400 dark:text-gray-500 font-medium">
            <span className="flex items-center gap-1.5">
              <Zap className="w-3 h-3 text-amber-400" />
              Progress
            </span>
            <span className="tabular-nums">{progress}%</span>
          </div>
          <div className="h-2 bg-gray-100 dark:bg-gray-800/60 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full relative overflow-hidden"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              {/* Shimmer effect on bar */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              />
            </motion.div>
          </div>
          <p className="text-center text-xs text-gray-400 dark:text-gray-500 pt-1">
            This usually takes 30–90 seconds
          </p>
        </motion.div>

      </div>
    </div>
  )
}
