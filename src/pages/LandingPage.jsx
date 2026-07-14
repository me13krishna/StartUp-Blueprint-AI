import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Sparkles, ArrowRight, Rocket, CheckCircle, ChevronRight,
  Brain, BarChart3, DollarSign, Globe, Target, Map,
  Shield, TrendingUp, Award, Mail, Linkedin, Github,
  Instagram, Star, Zap, Users, FileText, Code2,
  Layers, ExternalLink,
} from 'lucide-react'

/* ── Data ────────────────────────────────────────────── */
const FEATURES = [
  {
    icon: Brain, title: 'AI-Powered Analysis',
    desc: 'IBM watsonx AI processes your idea through advanced reasoning to generate expert-level business insights.',
    color: 'from-violet-500 to-indigo-500', bg: 'bg-violet-50 dark:bg-violet-900/20',
  },
  {
    icon: BarChart3, title: 'Market Research',
    desc: 'Deep market size analysis, growth rates, key trends, and competitive landscape tailored to your industry.',
    color: 'from-blue-500 to-cyan-500', bg: 'bg-blue-50 dark:bg-blue-900/20',
  },
  {
    icon: DollarSign, title: 'Revenue Planning',
    desc: 'Detailed business model canvas, pricing strategy, revenue projections, and break-even analysis.',
    color: 'from-emerald-500 to-teal-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20',
  },
  {
    icon: Globe, title: 'Government Schemes',
    desc: 'Discover country-specific grants, tax benefits, and government startup programs you qualify for.',
    color: 'from-orange-500 to-amber-500', bg: 'bg-orange-50 dark:bg-orange-900/20',
  },
  {
    icon: Target, title: 'Go-To-Market Strategy',
    desc: 'Phased launch and growth strategies with key milestones aligned to your startup stage.',
    color: 'from-pink-500 to-rose-500', bg: 'bg-pink-50 dark:bg-pink-900/20',
  },
  {
    icon: Map, title: '90-Day Roadmap',
    desc: 'Month-by-month action plan with concrete tasks to take your idea from concept to launch.',
    color: 'from-purple-500 to-violet-500', bg: 'bg-purple-50 dark:bg-purple-900/20',
  },
]

const HOW_IT_WORKS = [
  { step: '01', icon: FileText,  title: 'Describe Your Idea',    desc: 'Enter your startup concept in plain English with your industry, target market, and budget.' },
  { step: '02', icon: Brain,     title: 'AI Processes It',        desc: 'IBM watsonx AI analyzes your idea across 19 business dimensions using advanced reasoning.' },
  { step: '03', icon: Sparkles,  title: 'Blueprint Generated',    desc: 'Receive a complete, structured business blueprint with every section fully populated.' },
  { step: '04', icon: Rocket,    title: 'Launch with Confidence', desc: 'Edit, copy, download as PDF, and use your blueprint to pitch, plan, and build.' },
]

const STATS = [
  { value: '19', label: 'Blueprint Sections', icon: Layers },
  { value: '60s', label: 'Avg Generation',    icon: Zap },
  { value: '100%', label: 'AI-Powered',       icon: Brain },
  { value: '∞', label: 'Startup Ideas',       icon: Sparkles },
]

const SECTIONS = [
  'Executive Summary', 'Problem Statement', 'Solution', 'Target Customers',
  'Market Research', 'Competitor Analysis', 'Business Model Canvas', 'Revenue Model',
  'Marketing Strategy', 'Go-To-Market', 'Estimated Budget', 'Funding Opportunities',
  'Government Schemes', 'Legal Requirements', 'Technology Stack', 'SWOT Analysis',
  '90-Day Roadmap', 'Risk Analysis', 'Action Plan',
]

const SOCIAL_LINKS = [
  {
    icon: Mail, label: 'Email', href: 'mailto:krishna13mishra@gmail.com',
    color: 'hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 hover:border-red-200 dark:hover:border-red-800',
    iconColor: 'text-red-500',
  },
  {
    icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/krishnamishra13',
    color: 'hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-200 dark:hover:border-blue-800',
    iconColor: 'text-blue-500',
  },
  {
    icon: Github, label: 'GitHub', href: 'https://github.com/me13krishna',
    color: 'hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-gray-600',
    iconColor: 'text-gray-700 dark:text-gray-300',
  },
  {
    icon: Instagram, label: 'Instagram', href: 'https://instagram.com/me13_krishna',
    color: 'hover:bg-pink-50 dark:hover:bg-pink-900/20 hover:text-pink-600 dark:hover:text-pink-400 hover:border-pink-200 dark:hover:border-pink-800',
    iconColor: 'text-pink-500',
  },
]

/* ── Animation helpers ────────────────────────────── */
const fadeInUp = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
}

const stagger = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
})

/* ── Component ────────────────────────────────────── */
export function LandingPage() {
  return (
    <div className="overflow-hidden">

      {/* ╔══════════════════════════════════════╗ */}
      {/* ║              HERO                    ║ */}
      {/* ╚══════════════════════════════════════╝ */}
      <section className="relative min-h-screen flex items-center justify-center pt-16 hero-gradient">

        {/* Background orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="orb orb-indigo w-[600px] h-[600px] -top-64 -right-64 opacity-60" />
          <div className="orb orb-violet w-[500px] h-[500px] top-1/3 -left-48 opacity-50" />
          <div className="orb orb-blue w-[400px] h-[400px] bottom-0 right-1/3 opacity-40" />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">

          {/* Live badge */}
          <motion.div {...stagger(0)}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
                       bg-gradient-to-r from-indigo-50 to-violet-50
                       dark:from-indigo-900/30 dark:to-violet-900/30
                       border border-indigo-200/60 dark:border-indigo-700/40
                       text-indigo-700 dark:text-indigo-300 text-xs font-semibold mb-8 shadow-sm"
          >
            <span className="relative flex w-2 h-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
              <span className="relative inline-flex rounded-full w-2 h-2 bg-indigo-500" />
            </span>
            Powered by IBM watsonx AI
            <Star className="w-3 h-3 fill-current text-amber-400" />
          </motion.div>

          {/* Headline */}
          <motion.h1 {...stagger(0.08)}
            className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6"
            style={{ letterSpacing: '-0.04em', lineHeight: '1.06' }}
          >
            Turn Your{' '}
            <span className="gradient-text">Startup Idea</span>
            <br className="hidden sm:block" />
            {' '}Into a{' '}
            <span className="relative inline-block">
              Complete Blueprint
              <motion.svg
                className="absolute -bottom-2 left-0 w-full overflow-visible"
                viewBox="0 0 300 12" fill="none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <motion.path
                  d="M2 8 Q75 2 150 7 Q225 12 298 6"
                  stroke="url(#ugrad)" strokeWidth="3" strokeLinecap="round" fill="none"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                  transition={{ delay: 0.85, duration: 0.9, ease: 'easeOut' }}
                />
                <defs>
                  <linearGradient id="ugrad" x1="0" y1="0" x2="300" y2="0" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#7c3aed" /><stop offset="1" stopColor="#4f46e5" />
                  </linearGradient>
                </defs>
              </motion.svg>
            </span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p {...stagger(0.16)}
            className="text-lg md:text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed font-light"
          >
            Stop guessing. Get a real, AI-generated business blueprint in under a minute —
            market research, revenue models, competitor analysis, funding options, and a
            90-day action plan.
          </motion.p>

          {/* CTA buttons */}
          <motion.div {...stagger(0.24)} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/generate">
              <motion.button
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                className="btn-primary text-base px-8 py-4 rounded-2xl shadow-xl shadow-indigo-500/30"
              >
                <Rocket className="w-5 h-5" />
                Generate My Blueprint
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
            <a href="#how-it-works">
              <motion.button
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                className="btn-secondary text-base px-8 py-4 rounded-2xl"
              >
                How It Works
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </a>
          </motion.div>

          <motion.p {...stagger(0.32)} className="mt-5 text-sm text-gray-400 dark:text-gray-500">
            No signup required · No credit card · 100% AI-powered
          </motion.p>

          {/* Stats */}
          <motion.div {...stagger(0.4)} className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {STATS.map(s => (
              <div key={s.label} className="stat-card group">
                <div className="w-8 h-8 mx-auto mb-2 rounded-xl bg-gradient-to-br from-indigo-100 to-violet-100 dark:from-indigo-900/40 dark:to-violet-900/40 flex items-center justify-center">
                  <s.icon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div className="text-2xl font-black gradient-text mb-0.5">{s.value}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">{s.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Sections preview pill cloud */}
          <motion.div {...stagger(0.48)} className="mt-10 glass-card p-6 text-center">
            <p className="section-eyebrow text-center">Your blueprint includes 19 comprehensive sections</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {SECTIONS.map(s => (
                <span
                  key={s}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full
                    bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300
                    text-xs font-medium border border-indigo-100 dark:border-indigo-800/30
                    hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-colors duration-150"
                >
                  <CheckCircle className="w-2.5 h-2.5 flex-shrink-0" /> {s}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ╔══════════════════════════════════════╗ */}
      {/* ║             FEATURES                 ║ */}
      {/* ╚══════════════════════════════════════╝ */}
      <section className="py-28 bg-gray-50/70 dark:bg-gray-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <p className="section-eyebrow">What you get</p>
            <h2 className="section-title">Everything to Launch Your Startup</h2>
            <p className="section-subtitle">
              IBM watsonx AI generates expert-quality analysis across every critical dimension of your startup.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <motion.div key={f.title} {...stagger(i * 0.07)} className="feature-card group">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-105 transition-transform duration-300`}>
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ╔══════════════════════════════════════╗ */}
      {/* ║           HOW IT WORKS               ║ */}
      {/* ╚══════════════════════════════════════╝ */}
      <section id="how-it-works" className="py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <p className="section-eyebrow">The process</p>
            <h2 className="section-title">From Idea to Blueprint in 4 Steps</h2>
            <p className="section-subtitle">Fast, intelligent, and deeply personalised to your startup.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {HOW_IT_WORKS.map((item, i) => (
              <motion.div key={item.step} {...stagger(i * 0.1)} className="relative text-center group">
                {/* Connector line */}
                {i < HOW_IT_WORKS.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-px
                    bg-gradient-to-r from-indigo-200 via-indigo-100 to-transparent
                    dark:from-indigo-800 dark:via-indigo-900 z-0" />
                )}
                <div className="relative z-10">
                  <div className="w-20 h-20 mx-auto rounded-3xl
                    bg-gradient-to-br from-violet-600 to-indigo-600
                    flex flex-col items-center justify-center mb-5
                    shadow-xl shadow-indigo-500/20
                    group-hover:shadow-indigo-500/40 group-hover:-translate-y-1.5
                    transition-all duration-300">
                    <item.icon className="w-7 h-7 text-white/80 mb-0.5" />
                    <span className="text-white/55 text-[10px] font-bold tracking-widest">{item.step}</span>
                  </div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeInUp} className="mt-16 text-center">
            <Link to="/generate">
              <motion.button
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                className="btn-primary text-base px-10 py-4 rounded-2xl shadow-xl shadow-indigo-500/25"
              >
                <Zap className="w-5 h-5" />
                Start Building My Blueprint
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ╔══════════════════════════════════════╗ */}
      {/* ║         IBM WATSONX BANNER           ║ */}
      {/* ╚══════════════════════════════════════╝ */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-700 via-indigo-700 to-blue-800" />
        <div className="absolute inset-0 mesh-gradient opacity-25" />
        {/* Noise overlay */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }}
        />
        <motion.div {...fadeInUp} className="relative max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/20 text-white/80 text-xs font-semibold mb-6 backdrop-blur-sm">
            <Shield className="w-3.5 h-3.5" />
            Enterprise-Grade AI
          </div>
          <div className="flex items-center justify-center gap-5 mb-6">
            <Shield className="w-7 h-7 text-white/60" />
            <Award className="w-9 h-9 text-white" />
            <TrendingUp className="w-7 h-7 text-white/60" />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-5" style={{ letterSpacing: '-0.03em' }}>
            Built on IBM watsonx AI
          </h2>
          <p className="text-indigo-100 text-lg max-w-2xl mx-auto leading-relaxed">
            Enterprise-grade AI from IBM powers every blueprint. Advanced foundation models
            deliver comprehensive, accurate, and actionable startup analysis in seconds.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
            {['Advanced Reasoning', 'Structured Output', 'Real-Time Generation', '19 Sections'].map(tag => (
              <div key={tag} className="flex items-center gap-2 text-white/80 text-sm font-medium">
                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                {tag}
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ╔══════════════════════════════════════╗ */}
      {/* ║          DEVELOPER SECTION           ║ */}
      {/* ╚══════════════════════════════════════╝ */}
      <section id="developer" className="py-28 bg-gray-50/70 dark:bg-gray-900/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-14">
            <p className="section-eyebrow">The Creator</p>
            <h2 className="section-title">About the Developer</h2>
            <p className="section-subtitle">
              Built with passion for entrepreneurs and startup founders worldwide.
            </p>
          </motion.div>

          <motion.div {...fadeInUp} className="glass-card overflow-hidden">
            {/* Top accent bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-violet-500 via-indigo-500 to-blue-500" />

            <div className="p-8 md:p-12 relative">
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-indigo-50/60 dark:from-indigo-900/15 to-transparent rounded-bl-full pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-violet-50/40 dark:from-violet-900/10 to-transparent rounded-tr-full pointer-events-none" />

              <div className="relative flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-10">

                {/* Profile Photo */}
                <div className="flex-shrink-0 relative">
                  {/* Outer glow ring */}
                  <div className="absolute -inset-1.5 rounded-[28px] bg-gradient-to-br from-violet-500 to-indigo-600 opacity-30 blur-md" />
                  <div className="relative w-36 h-36 rounded-3xl overflow-hidden bg-gradient-to-br from-violet-500 to-indigo-600 shadow-2xl shadow-indigo-500/25">
                    <img
                      src="/developer.jpg"
                      alt="Krishna Mishra — Developer of StartUp Mentor"
                      className="w-full h-full object-cover"
                      onError={e => {
                        e.currentTarget.style.display = 'none'
                        const fb = e.currentTarget.nextSibling
                        if (fb) fb.style.display = 'flex'
                      }}
                    />
                    {/* Fallback initials */}
                    <div
                      className="hidden absolute inset-0 items-center justify-center"
                      style={{ display: 'none' }}
                    >
                      <span className="text-5xl font-black text-white/90" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>K</span>
                    </div>
                  </div>
                  {/* Verified badge */}
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-xl
                    bg-gradient-to-br from-emerald-400 to-teal-500
                    flex items-center justify-center shadow-lg shadow-emerald-500/30 border-2 border-white dark:border-gray-800">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 text-center md:text-left min-w-0">
                  {/* Name + badge row */}
                  <div className="flex flex-col md:flex-row md:items-center gap-3 mb-2 justify-center md:justify-start">
                    <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white" style={{ letterSpacing: '-0.02em' }}>
                      Krishna Mishra
                    </h3>
                    <div className="flex items-center gap-2 justify-center md:justify-start">
                      <span className="badge-indigo">Full-Stack Developer</span>
                      <span className="badge-violet">AI Builder</span>
                    </div>
                  </div>

                  <p className="text-gray-500 dark:text-gray-400 text-sm mb-1 font-medium">
                    IBM watsonx Expert · AI Solutions Architect
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-7 max-w-lg">
                    Passionate about building AI-powered products that solve real problems.
                    <strong className="font-semibold text-gray-800 dark:text-gray-200"> StartUp Mentor</strong> was created
                    to democratise access to professional business planning using the power of IBM watsonx AI —
                    making enterprise-grade strategy available to every founder.
                  </p>

                  {/* Social link buttons */}
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                    {SOCIAL_LINKS.map(({ icon: Icon, label, href, color, iconColor }) => (
                      <motion.a
                        key={label}
                        href={href}
                        target={href.startsWith('mailto') ? '_self' : '_blank'}
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05, y: -1 }}
                        whileTap={{ scale: 0.95 }}
                        className={`social-btn ${color}`}
                      >
                        <Icon className={`w-4 h-4 ${iconColor}`} />
                        {label}
                        {!href.startsWith('mailto') && (
                          <ExternalLink className="w-3 h-3 opacity-40 ml-0.5" />
                        )}
                      </motion.a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom tech strip */}
              <div className="relative mt-8 pt-6 border-t border-gray-100 dark:border-gray-700/50">
                <p className="text-xs text-gray-400 dark:text-gray-500 text-center md:text-left font-medium uppercase tracking-widest mb-3">
                  Built With
                </p>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  {['React 18', 'IBM watsonx', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'Express'].map(tech => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-gray-700/60 text-gray-600 dark:text-gray-300 text-xs font-medium border border-gray-200 dark:border-gray-600/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ╔══════════════════════════════════════╗ */}
      {/* ║               FOOTER                 ║ */}
      {/* ╚══════════════════════════════════════╝ */}
      <footer className="py-14 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">

            {/* Brand */}
            <div>
              <Link to="/" className="flex items-center gap-2.5 mb-3">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-md shadow-indigo-500/20">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <span className="font-extrabold text-gray-900 dark:text-white" style={{ letterSpacing: '-0.02em' }}>
                  StartUp <span className="gradient-text">Mentor</span>
                </span>
              </Link>
              <p className="text-xs text-gray-400 dark:text-gray-500 max-w-[200px] leading-relaxed">
                AI-powered startup blueprints for the next generation of founders.
              </p>
            </div>

            {/* Navigation links */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 dark:text-gray-400">
              <Link to="/" className="hover:text-gray-900 dark:hover:text-white transition-colors">Home</Link>
              <Link to="/generate" className="hover:text-gray-900 dark:hover:text-white transition-colors">Generate</Link>
              <a href="#how-it-works" className="hover:text-gray-900 dark:hover:text-white transition-colors">How It Works</a>
              <a href="#developer" className="hover:text-gray-900 dark:hover:text-white transition-colors">Developer</a>
            </div>

            {/* Credit block */}
            <div className="text-center md:text-right">
              <p className="text-sm text-gray-400 dark:text-gray-500">
                Built by{' '}
                <span className="font-semibold text-gray-700 dark:text-gray-200">Krishna Mishra</span>
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                Powered by IBM watsonx AI · © {new Date().getFullYear()} StartUp Mentor
              </p>
            </div>
          </div>

          {/* Bottom divider + tagline */}
          <div className="mt-10 pt-6 border-t border-gray-100 dark:border-gray-800/50 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-gray-400 dark:text-gray-600">
              StartUp Mentor — Democratising business planning with AI
            </p>
            <div className="flex items-center gap-2">
              <a
                href="mailto:krishna13mishra@gmail.com"
                className="text-xs text-gray-400 dark:text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                krishna13mishra@gmail.com
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
