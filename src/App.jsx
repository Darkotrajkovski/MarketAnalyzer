import { useState, useEffect } from 'react'

const companyFiles = import.meta.glob('/public/exports/*/*.json', { eager: true, import: 'default' })

function App() {
  const [companies, setCompanies] = useState([])
  const [selectedCompany, setSelectedCompany] = useState('')
  const [activeTab, setActiveTab] = useState(0)
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const companySet = new Set()
    Object.keys(companyFiles).forEach(path => {
      const match = path.match(/\/public\/exports\/([^/]+)\//)
      if (match) companySet.add(match[1])
    })
    const companyList = Array.from(companySet)
    setCompanies(companyList)
    if (companyList.length > 0) setSelectedCompany(companyList[0])
  }, [])

  useEffect(() => {
    if (!selectedCompany) return
    setLoading(true)
    const base = `/exports/${selectedCompany}/`
    fetch(base + `${selectedCompany}-dependency-map.json`)
      .then(r => r.json())
      .then(json => { setData(json); setLoading(false) })
      .catch(() => { setData(null); setLoading(false) })
  }, [selectedCompany])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Market Analyzer Dashboard</h1>
          <select
            value={selectedCompany}
            onChange={e => setSelectedCompany(e.target.value)}
            className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {companies.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
          </select>
        </div>

        <div className="flex gap-1 mb-6 border-b border-gray-200 dark:border-gray-700">
          {[
            { name: 'Downstream Map', index: 0 },
            { name: 'Stock Mappings', index: 1 },
            { name: 'Dependency Map', index: 2 }
          ].map(tab => (
            <button
              key={tab.index}
              onClick={() => setActiveTab(tab.index)}
              className={`px-6 py-3 font-medium text-sm transition-colors border-b-2 -mb-px ${
                activeTab === tab.index
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin h-10 w-10 border-4 border-blue-500 border-t-transparent rounded-full"></div>
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            {activeTab === 0 && <DownstreamMap data={data} />}
            {activeTab === 1 && <StockMappings data={data} />}
            {activeTab === 2 && <DependencyMap data={data} />}
          </div>
        )}
      </div>
    </div>
  )
}

function DownstreamMap({ data }) {
  if (!data || !data.downstreamGraph) return <EmptyState message="No downstream map data available" />

  const tiers = data.downstreamGraph.tiers || {}
  const nodes = []
  if (tiers.tier1) tiers.tier1.forEach(n => nodes.push({ ...n, tier: 1 }))
  if (tiers.tier2) tiers.tier2.forEach(n => nodes.push({ ...n, tier: 2 }))
  if (tiers.tier3) tiers.tier3.forEach(n => nodes.push({ ...n, tier: 3 }))

  const summary = data.downstreamGraph.summary || {}

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">{data.metadata?.subjectCompany || 'Unknown'}</h2>
        <div className="flex gap-4 text-sm text-gray-500">
          <span>Direction: <span className="font-medium text-gray-700 dark:text-gray-300">downstream</span></span>
          <span>Tiers: <span className="font-medium text-gray-700 dark:text-gray-300">{data.metadata?.tiersAnalyzed || 3}</span></span>
          <span>Nodes: <span className="font-medium text-gray-700 dark:text-gray-300">{summary.totalNodesIdentified || nodes.length}</span></span>
        </div>
      </div>
      <div className="space-y-4">
        {nodes.map((node, i) => (
          <div key={i} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold text-lg">{node.label || node.name || node.id}</h3>
              <div className="flex gap-2">
                <span className={`px-2 py-0.5 text-xs rounded-full ${
                  node.tier === 1 ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                  node.tier === 2 ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                  'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                }`}>Tier {node.tier}</span>
                {node.dependencyStrength && (
                  <span className={`px-2 py-0.5 text-xs rounded-full ${
                    node.dependencyStrength === 'critical' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' :
                    node.dependencyStrength === 'strong' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                    'bg-gray-100 text-gray-700 dark:bg-gray-600 dark:text-gray-300'
                  }`}>{node.dependencyStrength}</span>
                )}
              </div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{node.description}</p>
            {node.representativeEntities && node.representativeEntities.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {node.representativeEntities.map((e, j) => (
                  <span key={j} className="px-2 py-1 bg-white dark:bg-gray-600 text-xs rounded border border-gray-200 dark:border-gray-500">{e}</span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function StockMappings({ data }) {
  if (!data || !data.stockMappings) return <EmptyState message="No stock mappings data available" />

  const md = data.metadata || {}

  return (
    <div className="p-6">
      <div className="mb-6 grid grid-cols-4 gap-4">
        <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg text-center">
          <div className="text-2xl font-bold text-blue-600">{md.totalSecuritiesIdentified || 0}</div>
          <div className="text-sm text-gray-500">Total Securities</div>
        </div>
        <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg text-center">
          <div className="text-2xl font-bold text-green-600">{md.highConvictionCount || 0}</div>
          <div className="text-sm text-gray-500">High Conviction</div>
        </div>
        <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg text-center">
          <div className="text-2xl font-bold text-yellow-600">{md.mediumConvictionCount || 0}</div>
          <div className="text-sm text-gray-500">Medium Conviction</div>
        </div>
        <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg text-center">
          <div className="text-2xl font-bold text-orange-600">{md.lowConvictionCount || 0}</div>
          <div className="text-sm text-gray-500">Low Conviction</div>
        </div>
      </div>

      {data.stackedSignals && data.stackedSignals.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3">Top Stacked Signals</h3>
          <div className="space-y-3">
            {data.stackedSignals.map((signal, i) => (
              <div key={i} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="font-semibold">{signal.ticker}</span>
                    <span className="ml-2 text-gray-600 dark:text-gray-400">{signal.name}</span>
                    <span className="ml-2 text-xs text-gray-500">{signal.exchange}</span>
                  </div>
                  <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs rounded-full">
                    {signal.nodeCount || signal.nodes?.length || 0} nodes
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">{signal.combinedThesis || signal.note}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="text-lg font-semibold mb-3">Stock Mappings by Dependency</h3>
        <div className="space-y-4">
          {data.stockMappings.map((mapping, i) => {
            const tickers = mapping.tickers || mapping.stocks || []
            return (
              <div key={i} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    mapping.direction === 'upstream' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                    'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                  }`}>{mapping.direction}</span>
                  <span className="font-medium">{mapping.dependencyLabel}</span>
                  <span className="text-xs text-gray-500">{mapping.category}</span>
                  <span className={`px-2 py-0.5 text-xs rounded-full ${
                    mapping.obviousnessRating === 'non-obvious' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' :
                    mapping.obviousnessRating === 'moderate' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                    'bg-gray-100 text-gray-700 dark:bg-gray-600 dark:text-gray-300'
                  }`}>{mapping.obviousnessRating}</span>
                </div>
                <div className="space-y-2">
                  {tickers.map((stock, j) => (
                    <div key={j} className="flex items-center justify-between p-2 bg-white dark:bg-gray-600 rounded border border-gray-200 dark:border-gray-500">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-medium">{stock.ticker}</span>
                        <span className="text-sm">{stock.name}</span>
                        <span className="text-xs text-gray-500">{stock.exchange}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 text-xs rounded-full ${
                          stock.conviction === 'HIGH' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                          stock.conviction === 'MEDIUM' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                          'bg-gray-100 text-gray-700 dark:bg-gray-600 dark:text-gray-300'
                        }`}>{stock.conviction || stock.convictionLevel}</span>
                        {stock.benefitType && (
                          <span className="text-xs text-gray-500">{stock.benefitType}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function DependencyMap({ data }) {
  if (!data) return <EmptyState message="No dependency map data available" />

  const md = data.metadata || {}
  const totalNodes = (md.totalNodesUpstream || 0) + (md.totalNodesDownstream || 0)

  return (
    <div className="p-6">
      {md && (
        <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
          <h2 className="text-xl font-semibold mb-2">{md.subjectCompany}</h2>
          <div className="grid grid-cols-4 gap-4 text-sm">
            <div>Nodes: <span className="font-semibold">{totalNodes}</span></div>
            <div>Securities: <span className="font-semibold">{md.totalSecuritiesIdentified || 0}</span></div>
            <div>Legal Risk: <span className="font-semibold">{md.legalRiskProfile || 'N/A'}</span></div>
            <div>Ticker: <span className="font-semibold">{md.subjectTicker || 'N/A'}</span></div>
          </div>
        </div>
      )}

      {data.nonObviousSignals && data.nonObviousSignals.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3">Non-Obvious Investment Signals</h3>
          <div className="space-y-3">
            {data.nonObviousSignals.map((signal, i) => (
              <div key={i} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="px-2 py-0.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 text-xs rounded font-semibold mr-2">#{signal.rank}</span>
                    <span className="font-semibold">{signal.signalName}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="font-mono text-sm font-medium">{signal.ticker}</span>
                    <span className="text-xs text-gray-500">{signal.exchange}</span>
                    <span className={`px-2 py-0.5 text-xs rounded-full ${
                      signal.conviction === 'HIGH' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                      'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                    }`}>{signal.conviction}</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mb-2">Chain: {signal.chain?.join(' → ')}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{signal.oneLiner}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {data.rankedPicks && data.rankedPicks.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3">Ranked Picks (Top 20)</h3>
          <div className="space-y-3">
            {data.rankedPicks.slice(0, 20).map((pick, i) => (
              <div key={i} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="px-2 py-0.5 bg-gray-200 dark:bg-gray-600 text-xs rounded font-semibold mr-2">#{pick.rank}</span>
                    <span className="font-mono font-medium">{pick.ticker}</span>
                    <span className="ml-2 text-gray-600 dark:text-gray-400">{pick.name}</span>
                    <span className="ml-2 text-xs text-gray-500">{pick.exchange}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className={`px-2 py-0.5 text-xs rounded-full ${
                      pick.conviction === 'HIGH' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                      pick.conviction === 'MEDIUM' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                      'bg-gray-100 text-gray-700 dark:bg-gray-600 dark:text-gray-300'
                    }`}>{pick.conviction}</span>
                    {pick.binaryEventRisk && (
                      <span className="px-2 py-0.5 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-xs rounded">Binary Risk</span>
                    )}
                  </div>
                </div>
                <p className="text-xs text-gray-500 mb-1">{pick.direction} · {pick.tier} · {pick.obviousnessRating} · Score: {pick.convictionScore?.toFixed(1)}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{pick.thesis}</p>
                <p className="text-xs text-red-500 dark:text-red-400">Risk: {pick.keyRisk}</p>
                {pick.legalRiskNote && <p className="text-xs text-orange-500 mt-1">Legal: {pick.legalRiskNote}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {data.legalCatalysts && data.legalCatalysts.catalysts && data.legalCatalysts.catalysts.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3">Legal Catalysts</h3>
          <div className="space-y-3">
            {data.legalCatalysts.catalysts.map((lc, i) => (
              <div key={i} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold">{lc.title}</span>
                  <div className="flex gap-2">
                    <span className={`px-2 py-0.5 text-xs rounded-full ${
                      lc.potentialImpact === 'strongly_negative' || lc.potentialImpact === 'negative' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                      lc.potentialImpact === 'strongly_positive' || lc.potentialImpact === 'positive' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                      'bg-gray-100 text-gray-700 dark:bg-gray-600 dark:text-gray-300'
                    }`}>{lc.potentialImpact}</span>
                    <span className={`px-2 py-0.5 text-xs rounded-full ${
                      lc.impactMagnitude === 'high' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                      lc.impactMagnitude === 'medium' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                      'bg-gray-100 text-gray-700 dark:bg-gray-600 dark:text-gray-300'
                    }`}>{lc.impactMagnitude}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-500">Status: {lc.status} · Timing: {lc.catalystTiming}{lc.potentialExposure ? ` · Exposure: ${lc.potentialExposure}` : ''}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {data.legalCatalysts && data.legalCatalysts.upcomingCatalystCalendar && data.legalCatalysts.upcomingCatalystCalendar.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-3">Upcoming Catalyst Calendar</h3>
          <div className="space-y-3">
            {data.legalCatalysts.upcomingCatalystCalendar.map((cat, i) => (
              <div key={i} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono font-medium">{cat.date}</span>
                  <span className={`px-2 py-0.5 text-xs rounded-full ${
                    cat.direction?.includes('positive') ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                    cat.direction?.includes('negative') ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                    'bg-gray-100 text-gray-700 dark:bg-gray-600 dark:text-gray-300'
                  }`}>{cat.direction}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">{cat.summary}</p>
                <p className="text-xs text-gray-500">Type: {cat.type}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function EmptyState({ message }) {
  return (
    <div className="flex items-center justify-center h-64 text-gray-500">
      <p>{message}</p>
    </div>
  )
}

export default App
