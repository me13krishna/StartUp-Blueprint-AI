import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FileText, AlertTriangle, Lightbulb, Users, TrendingUp, Swords, Grid3X3,
  DollarSign, Megaphone, Map, Calculator, Banknote, Building2, Scale, Code2,
  Activity, Calendar, Shield, Zap, CheckCircle, Copy, Check, Edit3, X, Save,
  Download, RotateCcw, ChevronDown, ChevronUp, ExternalLink,
} from 'lucide-react'
import { useCopyToClipboard } from '../hooks/useCopyToClipboard'
import { blueprintSectionToText, downloadBlueprintPDF, getRiskColor, cn } from '../lib/utils'

// ── Blueprint Card Shell ──────────────────────────────────────────────────────
function BlueprintCard({ id, icon: Icon, title, colorClass, children }) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const { copy, copiedId } = useCopyToClipboard()

  const handleCopy = () => {
    const textContent = document.getElementById(`card-content-${id}`)?.innerText || ''
    copy(textContent, id)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="glass-card overflow-hidden card-hover"
      id={`card-${id}`}
    >
      {/* Card Header */}
      <div className={`px-5 py-4 flex items-center justify-between border-b border-gray-100 dark:border-gray-700/50`}>
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${colorClass} flex items-center justify-center flex-shrink-0`}>
            <Icon className="w-4.5 h-4.5 text-white w-[18px] h-[18px]" />
          </div>
          <h3 className="font-bold text-gray-900 dark:text-white text-sm">{title}</h3>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-all"
            title="Copy section"
          >
            {copiedId === id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-all"
          >
            {isCollapsed ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Card Content */}
      <AnimatePresence initial={false}>
        {!isCollapsed && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="p-5" id={`card-content-${id}`}>
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// ── Editable Text Field ───────────────────────────────────────────────────────
function EditableText({ value, className = '' }) {
  const [isEditing, setIsEditing] = useState(false)
  const [text, setText] = useState(value)

  return (
    <div className="group relative">
      {isEditing ? (
        <div className="flex flex-col gap-2">
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            className="w-full bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-700 rounded-lg px-3 py-2 text-sm text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 resize-none"
            rows={4}
            autoFocus
          />
          <div className="flex gap-2">
            <button
              onClick={() => setIsEditing(false)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-medium hover:bg-emerald-200 dark:hover:bg-emerald-900/50 transition-all"
            >
              <Save className="w-3 h-3" /> Save
            </button>
            <button
              onClick={() => { setText(value); setIsEditing(false) }}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
            >
              <X className="w-3 h-3" /> Cancel
            </button>
          </div>
        </div>
      ) : (
        <div
          className={`relative text-sm text-gray-700 dark:text-gray-300 leading-relaxed ${className}`}
          onClick={() => setIsEditing(true)}
        >
          {text}
          <button className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded bg-gray-100 dark:bg-gray-700">
            <Edit3 className="w-2.5 h-2.5 text-gray-500" />
          </button>
        </div>
      )}
    </div>
  )
}

// ── Tag / Badge ───────────────────────────────────────────────────────────────
function Tag({ text, variant = 'default' }) {
  const variants = {
    default: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 border-indigo-100 dark:border-indigo-800/40',
    success: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 border-emerald-100 dark:border-emerald-800/40',
    warning: 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 border-amber-100 dark:border-amber-800/40',
    purple: 'bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 border-purple-100 dark:border-purple-800/40',
  }
  return (
    <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium border ${variants[variant]}`}>
      {text}
    </span>
  )
}

// ── Bullet List ───────────────────────────────────────────────────────────────
function BulletList({ items, variant = 'default' }) {
  if (!Array.isArray(items) || items.length === 0) return null
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2.5">
          <CheckCircle className={`w-4 h-4 mt-0.5 flex-shrink-0 ${variant === 'warning' ? 'text-amber-500' : 'text-indigo-500'}`} />
          <span className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  )
}

// ── KV Row ────────────────────────────────────────────────────────────────────
function KVRow({ label, value }) {
  return (
    <div className="flex gap-3 py-2 border-b border-gray-50 dark:border-gray-700/30 last:border-0">
      <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wide w-36 flex-shrink-0 mt-0.5">{label}</span>
      <span className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{value}</span>
    </div>
  )
}

// ── Main Dashboard ────────────────────────────────────────────────────────────
export function BlueprintDashboard({ blueprint, onStartOver }) {
  const [isDownloading, setIsDownloading] = useState(false)

  const handleDownloadPDF = async () => {
    setIsDownloading(true)
    await downloadBlueprintPDF('blueprint-dashboard', 'startup-blueprint.pdf')
    setIsDownloading(false)
  }

  const bp = blueprint

  return (
    <div className="min-h-screen pt-20 pb-16 bg-gray-50/50 dark:bg-gray-950">
      {/* Dashboard Header */}
      <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-b border-gray-200/70 dark:border-gray-800 sticky top-16 z-40 no-print shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center flex-shrink-0 shadow-md shadow-indigo-500/20">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <div className="min-w-0">
              <h1 className="text-base font-bold text-gray-900 dark:text-white truncate" style={{ letterSpacing: '-0.01em' }}>
                Startup Blueprint
              </h1>
              <p className="text-xs text-gray-400 dark:text-gray-500">Generated by IBM watsonx AI · StartUp Mentor</p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleDownloadPDF}
              disabled={isDownloading}
              className="btn-primary flex items-center gap-2 text-sm py-2 px-4 disabled:opacity-60"
            >
              {isDownloading
                ? <><Zap className="w-3.5 h-3.5 animate-spin" />Exporting...</>
                : <><Download className="w-3.5 h-3.5" />Download PDF</>}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onStartOver}
              className="btn-secondary flex items-center gap-2 text-sm py-2 px-4"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Start Over
            </motion.button>
          </div>
        </div>
      </div>

      {/* Blueprint Grid */}
      <div id="blueprint-dashboard" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="columns-1 md:columns-2 xl:columns-3 gap-5 space-y-5">

          {/* 1. Executive Summary */}
          <BlueprintCard id="exec" icon={FileText} title="Executive Summary" colorClass="from-indigo-500 to-indigo-600">
            <EditableText value={bp.executiveSummary} />
          </BlueprintCard>

          {/* 2. Problem Statement */}
          <BlueprintCard id="problem" icon={AlertTriangle} title="Problem Statement" colorClass="from-rose-500 to-rose-600">
            <EditableText value={bp.problemStatement} />
          </BlueprintCard>

          {/* 3. Solution */}
          <BlueprintCard id="solution" icon={Lightbulb} title="Solution" colorClass="from-amber-500 to-orange-500">
            <EditableText value={bp.solution} />
          </BlueprintCard>

          {/* 4. Target Customers */}
          <BlueprintCard id="customers" icon={Users} title="Target Customers" colorClass="from-cyan-500 to-blue-500">
            {bp.targetCustomers && (
              <div className="space-y-1.5">
                <KVRow label="Primary Segment" value={bp.targetCustomers.primarySegment} />
                <KVRow label="Secondary Segment" value={bp.targetCustomers.secondarySegment} />
                <KVRow label="Customer Persona" value={bp.targetCustomers.customerPersona} />
                <KVRow label="Market Size (TAM/SAM)" value={bp.targetCustomers.estimatedMarketSize} />
              </div>
            )}
          </BlueprintCard>

          {/* 5. Market Research */}
          <BlueprintCard id="market" icon={TrendingUp} title="Market Research" colorClass="from-emerald-500 to-teal-500">
            {bp.marketResearch && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 text-center">
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Market Size</p>
                    <p className="font-bold text-indigo-700 dark:text-indigo-300 text-sm">{bp.marketResearch.marketSize}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-center">
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Growth Rate</p>
                    <p className="font-bold text-emerald-700 dark:text-emerald-300 text-sm">{bp.marketResearch.growthRate}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Key Trends</p>
                  <BulletList items={bp.marketResearch.keyTrends} />
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{bp.marketResearch.marketOpportunity}</p>
              </div>
            )}
          </BlueprintCard>

          {/* 6. Competitor Analysis */}
          <BlueprintCard id="competitors" icon={Swords} title="Competitor Analysis" colorClass="from-violet-500 to-purple-600">
            {Array.isArray(bp.competitorAnalysis) && bp.competitorAnalysis.length > 0 && (
              <div className="space-y-3">
                {bp.competitorAnalysis.map((comp, i) => (
                  <div key={i} className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/30">
                    <p className="font-semibold text-gray-900 dark:text-white text-sm mb-2">{comp.name}</p>
                    <div className="grid grid-cols-1 gap-1">
                      <div className="flex gap-2 text-xs">
                        <span className="text-emerald-600 font-medium w-16 flex-shrink-0">Strength:</span>
                        <span className="text-gray-600 dark:text-gray-400">{comp.strength}</span>
                      </div>
                      <div className="flex gap-2 text-xs">
                        <span className="text-rose-600 font-medium w-16 flex-shrink-0">Weakness:</span>
                        <span className="text-gray-600 dark:text-gray-400">{comp.weakness}</span>
                      </div>
                      <div className="flex gap-2 text-xs">
                        <span className="text-indigo-600 font-medium w-16 flex-shrink-0">Differ:</span>
                        <span className="text-gray-600 dark:text-gray-400">{comp.differentiator}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </BlueprintCard>

          {/* 7. Business Model Canvas */}
          <BlueprintCard id="bmc" icon={Grid3X3} title="Business Model Canvas" colorClass="from-orange-500 to-amber-500">
            {bp.businessModelCanvas && (
              <div className="space-y-3">
                {Object.entries(bp.businessModelCanvas).map(([key, val]) => (
                  <div key={key}>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {Array.isArray(val)
                        ? val.map((item, i) => <Tag key={i} text={item} />)
                        : <span className="text-sm text-gray-600 dark:text-gray-400">{val}</span>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </BlueprintCard>

          {/* 8. Revenue Model */}
          <BlueprintCard id="revenue" icon={DollarSign} title="Revenue Model" colorClass="from-emerald-500 to-green-600">
            {bp.revenueModel && (
              <div className="space-y-3">
                <KVRow label="Primary Model" value={bp.revenueModel.primaryModel} />
                <KVRow label="Pricing Strategy" value={bp.revenueModel.pricingStrategy} />
                <KVRow label="Break-even" value={bp.revenueModel.breakEvenPoint} />
                {bp.revenueModel.projectedRevenue && (
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Revenue Projections</p>
                    <div className="grid grid-cols-3 gap-2">
                      {Object.entries(bp.revenueModel.projectedRevenue).map(([year, amt]) => (
                        <div key={year} className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-center">
                          <p className="text-xs text-gray-400 mb-0.5 capitalize">{year.replace(/(\d)/, ' $1')}</p>
                          <p className="text-sm font-bold text-emerald-700 dark:text-emerald-400">{amt}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {Array.isArray(bp.revenueModel.revenueStreams) && (
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Revenue Streams</p>
                    <div className="flex flex-wrap gap-1.5">
                      {bp.revenueModel.revenueStreams.map((s, i) => <Tag key={i} text={s} variant="success" />)}
                    </div>
                  </div>
                )}
              </div>
            )}
          </BlueprintCard>

          {/* 9. Marketing Strategy */}
          <BlueprintCard id="marketing" icon={Megaphone} title="Marketing Strategy" colorClass="from-pink-500 to-rose-500">
            {bp.marketingStrategy && (
              <div className="space-y-3">
                {bp.marketingStrategy.contentStrategy && (
                  <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{bp.marketingStrategy.contentStrategy}</p>
                )}
                {bp.marketingStrategy.channels && (
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Channels</p>
                    <div className="flex flex-wrap gap-1.5">
                      {bp.marketingStrategy.channels.map((c, i) => <Tag key={i} text={c} variant="purple" />)}
                    </div>
                  </div>
                )}
                {bp.marketingStrategy.socialMedia && (
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Social Media</p>
                    <div className="flex flex-wrap gap-1.5">
                      {bp.marketingStrategy.socialMedia.map((s, i) => <Tag key={i} text={s} />)}
                    </div>
                  </div>
                )}
                {bp.marketingStrategy.seoStrategy && (
                  <KVRow label="SEO Strategy" value={bp.marketingStrategy.seoStrategy} />
                )}
              </div>
            )}
          </BlueprintCard>

          {/* 10. Go-To-Market Strategy */}
          <BlueprintCard id="gtm" icon={Map} title="Go-To-Market Strategy" colorClass="from-blue-500 to-cyan-500">
            {bp.goToMarketStrategy && (
              <div className="space-y-3">
                {bp.goToMarketStrategy.launchPhase && (
                  <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20">
                    <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">Phase 1 — Launch</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{bp.goToMarketStrategy.launchPhase}</p>
                  </div>
                )}
                {bp.goToMarketStrategy.growthPhase && (
                  <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-900/20">
                    <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-1">Phase 2 — Growth</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{bp.goToMarketStrategy.growthPhase}</p>
                  </div>
                )}
                {bp.goToMarketStrategy.scalePhase && (
                  <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-900/20">
                    <p className="text-xs font-semibold text-purple-600 dark:text-purple-400 mb-1">Phase 3 — Scale</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{bp.goToMarketStrategy.scalePhase}</p>
                  </div>
                )}
                {Array.isArray(bp.goToMarketStrategy.keyMilestones) && (
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Key Milestones</p>
                    <BulletList items={bp.goToMarketStrategy.keyMilestones} />
                  </div>
                )}
              </div>
            )}
          </BlueprintCard>

          {/* 11. Estimated Budget */}
          <BlueprintCard id="budget" icon={Calculator} title="Estimated Budget" colorClass="from-teal-500 to-emerald-500">
            {bp.estimatedBudget && (
              <div className="space-y-3">
                <div className="text-center p-4 rounded-xl bg-gradient-to-br from-teal-50 to-emerald-50 dark:from-teal-900/20 dark:to-emerald-900/20">
                  <p className="text-xs text-gray-400 mb-1">Total Budget</p>
                  <p className="text-2xl font-black text-teal-700 dark:text-teal-300">{bp.estimatedBudget.total}</p>
                </div>
                {Array.isArray(bp.estimatedBudget.breakdown) && (
                  <div className="space-y-2">
                    {bp.estimatedBudget.breakdown.map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <span className="text-xs text-gray-600 dark:text-gray-400 flex-1 min-w-0 truncate">{item.category}</span>
                        <div className="w-20 h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden flex-shrink-0">
                          <div
                            className="h-full bg-gradient-to-r from-teal-400 to-emerald-500 rounded-full"
                            style={{ width: item.percentage }}
                          />
                        </div>
                        <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 w-20 text-right flex-shrink-0">{item.amount}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </BlueprintCard>

          {/* 12. Funding Opportunities */}
          <BlueprintCard id="funding" icon={Banknote} title="Funding Opportunities" colorClass="from-yellow-500 to-amber-500">
            {Array.isArray(bp.fundingOpportunities) && bp.fundingOpportunities.length > 0 && (
              <div className="space-y-3">
                {bp.fundingOpportunities.map((fund, i) => (
                  <div key={i} className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800/30">
                    <div className="flex items-center justify-between mb-1.5">
                      <p className="font-semibold text-gray-900 dark:text-white text-sm">{fund.type}</p>
                      {fund.avgAmount && (
                        <span className="text-xs font-bold text-amber-700 dark:text-amber-400">{fund.avgAmount}</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">{fund.description}</p>
                    <p className="text-xs text-indigo-600 dark:text-indigo-400">{fund.suitability}</p>
                  </div>
                ))}
              </div>
            )}
          </BlueprintCard>

          {/* 13. Government Schemes */}
          <BlueprintCard id="schemes" icon={Building2} title="Government Schemes" colorClass="from-sky-500 to-blue-600">
            {Array.isArray(bp.governmentSchemes) && bp.governmentSchemes.length > 0 && (
              <div className="space-y-3">
                {bp.governmentSchemes.map((scheme, i) => (
                  <div key={i} className="p-3 rounded-xl bg-sky-50 dark:bg-sky-900/20 border border-sky-100 dark:border-sky-800/30">
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <p className="font-semibold text-gray-900 dark:text-white text-sm">{scheme.name}</p>
                      <Tag text={scheme.country || scheme.region || 'National'} />
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">{scheme.description}</p>
                    {scheme.eligibility && (
                      <p className="text-xs text-sky-600 dark:text-sky-400"><strong>Eligibility:</strong> {scheme.eligibility}</p>
                    )}
                    {scheme.benefit && (
                      <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-0.5"><strong>Benefit:</strong> {scheme.benefit}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </BlueprintCard>

          {/* 14. Legal Requirements */}
          <BlueprintCard id="legal" icon={Scale} title="Legal Requirements" colorClass="from-slate-500 to-gray-600">
            {bp.legalRequirements && (
              <div className="space-y-3">
                {bp.legalRequirements.businessStructure && (
                  <KVRow label="Structure" value={bp.legalRequirements.businessStructure} />
                )}
                {bp.legalRequirements.intellectualProperty && (
                  <KVRow label="IP Strategy" value={bp.legalRequirements.intellectualProperty} />
                )}
                {Array.isArray(bp.legalRequirements.registrations) && (
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Registrations</p>
                    <div className="flex flex-wrap gap-1.5">
                      {bp.legalRequirements.registrations.map((r, i) => <Tag key={i} text={r} />)}
                    </div>
                  </div>
                )}
                {Array.isArray(bp.legalRequirements.licenses) && (
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Licenses</p>
                    <BulletList items={bp.legalRequirements.licenses} />
                  </div>
                )}
                {Array.isArray(bp.legalRequirements.compliance) && (
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Compliance</p>
                    <BulletList items={bp.legalRequirements.compliance} />
                  </div>
                )}
              </div>
            )}
          </BlueprintCard>

          {/* 15. Technology Stack */}
          <BlueprintCard id="tech" icon={Code2} title="Technology Stack" colorClass="from-fuchsia-500 to-purple-600">
            {bp.technologyStack && (
              <div className="space-y-3">
                {Object.entries(bp.technologyStack).map(([layer, techs]) => (
                  <div key={layer}>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5 capitalize">
                      {layer.replace(/([A-Z])/g, ' $1').trim()}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {Array.isArray(techs)
                        ? techs.map((t, i) => <Tag key={i} text={t} variant="purple" />)
                        : <Tag text={String(techs)} variant="purple" />}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </BlueprintCard>

          {/* 16. SWOT Analysis */}
          <BlueprintCard id="swot" icon={Activity} title="SWOT Analysis" colorClass="from-indigo-500 to-blue-600">
            {bp.swotAnalysis && (
              <div className="grid grid-cols-2 gap-2">
                {[
                  { key: 'strengths', label: 'Strengths', color: 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800/30', textColor: 'text-emerald-700 dark:text-emerald-400' },
                  { key: 'weaknesses', label: 'Weaknesses', color: 'bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-800/30', textColor: 'text-rose-700 dark:text-rose-400' },
                  { key: 'opportunities', label: 'Opportunities', color: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800/30', textColor: 'text-blue-700 dark:text-blue-400' },
                  { key: 'threats', label: 'Threats', color: 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800/30', textColor: 'text-amber-700 dark:text-amber-400' },
                ].map(({ key, label, color, textColor }) => (
                  <div key={key} className={`p-3 rounded-xl border ${color}`}>
                    <p className={`text-xs font-bold mb-2 ${textColor}`}>{label}</p>
                    <ul className="space-y-1">
                      {Array.isArray(bp.swotAnalysis[key]) && bp.swotAnalysis[key].map((item, i) => (
                        <li key={i} className="text-xs text-gray-600 dark:text-gray-400 flex items-start gap-1.5">
                          <span className={`text-xs mt-0.5 ${textColor}`}>•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </BlueprintCard>

          {/* 17. 90-Day Roadmap */}
          <BlueprintCard id="roadmap" icon={Calendar} title="90-Day Roadmap" colorClass="from-violet-500 to-indigo-600">
            {bp.roadmap90Days && (
              <div className="space-y-3">
                {Object.entries(bp.roadmap90Days).map(([phase, data], i) => {
                  const phaseColors = [
                    'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800/30 text-blue-700 dark:text-blue-400',
                    'bg-violet-50 dark:bg-violet-900/20 border-violet-200 dark:border-violet-800/30 text-violet-700 dark:text-violet-400',
                    'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800/30 text-indigo-700 dark:text-indigo-400',
                  ]
                  return (
                    <div key={phase} className={`p-3 rounded-xl border ${phaseColors[i]?.split(' ').slice(0, 4).join(' ')}`}>
                      <p className={`text-xs font-bold mb-2 ${phaseColors[i]?.split(' ').slice(4).join(' ')}`}>
                        {data.title || phase}
                      </p>
                      <ul className="space-y-1">
                        {Array.isArray(data.tasks) && data.tasks.map((task, j) => (
                          <li key={j} className="flex items-start gap-1.5 text-xs text-gray-600 dark:text-gray-400">
                            <span className="w-4 h-4 rounded-full border-2 border-current opacity-60 flex-shrink-0 mt-0.5" />
                            {task}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )
                })}
              </div>
            )}
          </BlueprintCard>

          {/* 18. Risk Analysis */}
          <BlueprintCard id="risks" icon={Shield} title="Risk Analysis" colorClass="from-red-500 to-rose-600">
            {Array.isArray(bp.riskAnalysis) && bp.riskAnalysis.length > 0 && (
              <div className="space-y-2.5">
                {bp.riskAnalysis.map((risk, i) => (
                  <div key={i} className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/30">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <p className="font-semibold text-gray-900 dark:text-white text-sm">{risk.risk}</p>
                      <div className="flex gap-1.5">
                        <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', getRiskColor(risk.probability))}>
                          P: {risk.probability}
                        </span>
                        <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', getRiskColor(risk.impact))}>
                          I: {risk.impact}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{risk.mitigation}</p>
                  </div>
                ))}
              </div>
            )}
          </BlueprintCard>

          {/* 19. Action Plan */}
          <BlueprintCard id="action" icon={Zap} title="Action Plan" colorClass="from-indigo-500 to-purple-600">
            {bp.actionPlan && (
              <div className="space-y-3">
                {bp.actionPlan.longTermVision && (
                  <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20">
                    <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-1">Long-Term Vision</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{bp.actionPlan.longTermVision}</p>
                  </div>
                )}
                {Array.isArray(bp.actionPlan.immediateActions) && (
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Immediate Actions</p>
                    <BulletList items={bp.actionPlan.immediateActions} />
                  </div>
                )}
                {Array.isArray(bp.actionPlan.shortTermGoals) && (
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Short-Term Goals</p>
                    <BulletList items={bp.actionPlan.shortTermGoals} />
                  </div>
                )}
                {Array.isArray(bp.actionPlan.successMetrics) && (
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Success Metrics</p>
                    <div className="flex flex-wrap gap-1.5">
                      {bp.actionPlan.successMetrics.map((m, i) => <Tag key={i} text={m} variant="success" />)}
                    </div>
                  </div>
                )}
              </div>
            )}
          </BlueprintCard>

        </div>

        {/* Bottom actions */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 no-print">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleDownloadPDF}
            disabled={isDownloading}
            className="btn-primary flex items-center gap-2 py-3 px-8"
          >
            <Download className="w-4 h-4" />
            {isDownloading ? 'Generating PDF...' : 'Download Full Blueprint PDF'}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onStartOver}
            className="btn-secondary flex items-center gap-2 py-3 px-8"
          >
            <RotateCcw className="w-4 h-4" />
            Generate Another Blueprint
          </motion.button>
        </div>
      </div>
    </div>
  )
}
