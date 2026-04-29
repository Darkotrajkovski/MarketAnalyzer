import { useState, useEffect } from 'react'

// Glob all JSON files inside exports folders to discover companies at build time
const companyFiles = import.meta.glob('/public/exports/*/*.json', { eager: true, import: 'default' })

function App() {
  const [companies, setCompanies] = useState([])
  const [selectedCompany, setSelectedCompany] = useState('')
  const [activeTab, setActiveTab] = useState(0)
  const [data, setData] = useState({ downstream: null, stocks: null, dependency: null })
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
    Promise.all([
      fetch(base + `${selectedCompany}_downstream_map.json`).then(r => r.json()).catch(() => null),
      fetch(base + `${selectedCompany}_stock_mappings.json`).then(r => r.json()).catch(() => null),
      fetch(base + `${selectedCompany}-dependency-map.json`).then(r => r.json()).catch(() => null)
    ]).then(([downstream, stocks, dependency]) => {
      setData({ downstream, stocks, dependency })
      setLoading(false)
    })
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
            {activeTab === 0 && <DownstreamMap data={data.downstream} />}
            {activeTab === 1 && <StockMappings data={data.stocks} />}
            {activeTab === 2 && <DependencyMap data={data.dependency} />}
          </div>
        )}
      </div>
    </div>
  )
}

function DownstreamMap({ data }) {
  if (!data) return <EmptyState message="No downstream map data available" />
  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">{data.companyName}</h2>
        <div className="flex gap-4 text-sm text-gray-500">
          <span>Direction: <span className="font-medium text-gray-700 dark:text-gray-300">{data.direction}</span></span>
          <span>Tiers: <span className="font-medium text-gray-700 dark:text-gray-300">{data.tiersAnalyzed}</span></span>
          <span>Nodes: <span className="font-medium text-gray-700 dark:text-gray-300">{data.downstreamNodes?.length || 0}</span></span>
        </div>
      </div>
      <div className="space-y-4">
        {(data.downstreamNodes || []).map((node, i) => (
          <div key={i} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold text-lg">{node.name}</h3>
              <div className="flex gap-2">
                <span className={`px-2 py-0.5 text-xs rounded-full ${
                  node.tier === 1 ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                  node.tier === 2 ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                  'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                }`}>Tier {node.tier}</span>
                <span className={`px-2 py-0.5 text-xs rounded-full ${
                  node.strategicImportance === 'critical' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' :
                  node.strategicImportance === 'high' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                  'bg-gray-100 text-gray-700 dark:bg-gray-600 dark:text-gray-300'
                }`}>{node.strategicImportance}</span>
              </div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{node.description}</p>
            {node.representativeEntities && (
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
  if (!data) return <EmptyState message="No stock mappings data available" />
  return (
    <div className="p-6">
      <div className="mb-6 grid grid-cols-4 gap-4">
        <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg text-center">
          <div className="text-2xl font-bold text-blue-600">{data.totalSecuritiesIdentified}</div>
          <div className="text-sm text-gray-500">Total Securities</div>
        </div>
        <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg text-center">
          <div className="text-2xl font-bold text-green-600">{data.totalStocks}</div>
          <div className="text-sm text-gray-500">Stocks</div>
        </div>
        <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg text-center">
          <div className="text-2xl font-bold text-purple-600">{data.totalETFs}</div>
          <div className="text-sm text-gray-500">ETFs</div>
        </div>
        <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg text-center">
          <div className="text-2xl font-bold text-orange-600">{data.globalExchanges?.length || 0}</div>
          <div className="text-sm text-gray-500">Exchanges</div>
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
                    {signal.dependencyNodes?.length || 0} nodes
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">{signal.note}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="text-lg font-semibold mb-3">Stock Mappings by Dependency</h3>
        <div className="space-y-4">
          {(data.stockMappings || []).map((mapping, i) => (
            <div key={i} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600">
              <div className="flex items-center gap-2 mb-3">
                <span className={`px-2 py-1 text-xs rounded-full ${
                  mapping.direction === 'upstream' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                  'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                }`}>{mapping.direction}</span>
                <span className="font-medium">{mapping.dependencyLabel}</span>
                <span className="text-xs text-gray-500">{mapping.category}</span>
              </div>
              <div className="space-y-2">
                {(mapping.stocks || []).map((stock, j) => (
                  <div key={j} className="flex items-center justify-between p-2 bg-white dark:bg-gray-600 rounded border border-gray-200 dark:border-gray-500">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-medium">{stock.ticker}</span>
                      <span className="text-sm">{stock.name}</span>
                      <span className="text-xs text-gray-500">{stock.exchange}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 text-xs rounded-full ${
                        stock.convictionLevel === 'HIGH' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                        stock.convictionLevel === 'MEDIUM' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                        'bg-gray-100 text-gray-700 dark:bg-gray-600 dark:text-gray-300'
                      }`}>{stock.convictionLevel}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        stock.direction === 'positive' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                        'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                      }`}>{stock.direction}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function DependencyMap({ data }) {
  if (!data) return <EmptyState message="No dependency map data available" />
  return (
    <div className="p-6">
      {data.metadata && (
        <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
          <h2 className="text-xl font-semibold mb-2">{data.metadata.companyName}</h2>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>Nodes: <span className="font-semibold">{data.metadata.totalNodesMapped}</span></div>
            <div>Stocks: <span className="font-semibold">{data.metadata.totalStocksIdentified}</span></div>
            <div>Risk: <span className="font-semibold">{data.metadata.overallRiskProfile}</span></div>
          </div>
        </div>
      )}

      {data.topSignals && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3">Top Signals</h3>
          <div className="space-y-3">
            {(data.topSignals || []).map((signal, i) => (
              <div key={i} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="font-semibold">{signal.ticker}</span>
                    <span className="ml-2 text-gray-600 dark:text-gray-400">{signal.name}</span>
                    <span className="ml-2 px-2 py-0.5 bg-gray-200 dark:bg-gray-600 text-xs rounded">{signal.theme}</span>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    signal.conviction === 'HIGH' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                    signal.conviction === 'MEDIUM_HIGH' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' :
                    'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                  }`}>{signal.conviction}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">{signal.thesis}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {data.supplyChainChokepoints && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3">Supply Chain Chokepoints</h3>
          <div className="space-y-3">
            {(data.supplyChainChokepoints || []).map((cp, i) => (
              <div key={i} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold">{cp.node}</span>
                  <span className={`px-2 py-0.5 text-xs rounded-full ${
                    cp.risk.includes('single') ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                    cp.risk.includes('geopolitical') ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' :
                    'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                  }`}>{cp.risk}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">{cp.alternative}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {data.legalCatalysts && data.legalCatalysts.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-3">Legal Catalysts</h3>
          <div className="space-y-3">
            {(data.legalCatalysts || []).map((lc, i) => (
              <div key={i} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold">{lc.title}</span>
                  <div className="flex gap-2">
                    <span className={`px-2 py-0.5 text-xs rounded-full ${
                      lc.impactLevel === 'HIGH' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                      'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                    }`}>{lc.impactLevel}</span>
                    <span className={`px-2 py-0.5 text-xs rounded-full ${
                      lc.direction === 'positive' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                      'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                    }`}>{lc.direction}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-500">Status: {lc.status} | Expected: {lc.expectedResolution}</p>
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
