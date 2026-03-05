import React, { useState, useMemo } from 'react'
import {
  BarChart2, PlusCircle, X, Trash2, Save, Search,
  TrendingUp, DollarSign, Activity, Layers
} from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, Cell
} from 'recharts'
import StockTable from './StockTable'
import {
  STOCKS, SECTORS, getSectorColor, getSectorLabel,
  formatMultiple, formatPercent, formatMarketCap
} from '../../data/stockData'

function MetricCard({ label, value, subLabel, color = 'blue', icon: Icon }) {
  const colorMap = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    green: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    amber: 'bg-amber-50 text-amber-600 border-amber-100',
    purple: 'bg-purple-50 text-purple-600 border-purple-100',
  }
  return (
    <div className={`rounded-lg border p-4 ${colorMap[color]}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium opacity-70 mb-1">{label}</p>
          <p className="text-2xl font-bold">{value}</p>
          {subLabel && <p className="text-xs opacity-60 mt-1">{subLabel}</p>}
        </div>
        {Icon && <Icon size={18} className="opacity-40" />}
      </div>
    </div>
  )
}

export default function IndexBuilder({ indexTickers, onToggleIndex, onClearIndex }) {
  const [indexName, setIndexName] = useState('My FinTech Index')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeView, setActiveView] = useState('table') // table | chart

  const indexStocks = useMemo(
    () => STOCKS.filter(s => indexTickers.includes(s.ticker)),
    [indexTickers]
  )

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return []
    const q = searchQuery.toLowerCase()
    return STOCKS.filter(s =>
      !indexTickers.includes(s.ticker) &&
      (s.ticker.toLowerCase().includes(q) || s.name.toLowerCase().includes(q))
    ).slice(0, 8)
  }, [searchQuery, indexTickers])

  // Aggregate stats
  const stats = useMemo(() => {
    if (indexStocks.length === 0) return null
    const totalMktCap = indexStocks.reduce((a, s) => a + s.marketCap, 0)
    const valid = (key) => indexStocks.filter(s => s[key] !== null)
    const avg = (key) => {
      const v = valid(key)
      return v.length ? v.reduce((a, s) => a + s[key], 0) / v.length : null
    }
    return {
      totalMktCap,
      avgEvRevenue: avg('evRevenue'),
      avgEvEbitda: avg('evEbitda'),
      avgPe: avg('pe'),
      avgRevenueGrowth: avg('revenueGrowth'),
      avgGrossMargin: avg('grossMargin'),
      avgNtmGrowth: avg('ntmRevGrowth'),
      count: indexStocks.length,
    }
  }, [indexStocks])

  // Sector breakdown for chart
  const sectorBreakdown = useMemo(() => {
    const counts = {}
    indexStocks.forEach(s => {
      counts[s.sector] = (counts[s.sector] || 0) + 1
    })
    return Object.entries(counts).map(([sector, count]) => ({
      sector: getSectorLabel(sector),
      count,
      color: getSectorColor(sector).color,
    }))
  }, [indexStocks])

  // Multiples chart data
  const multiplesData = useMemo(() => {
    return indexStocks.map(s => ({
      ticker: s.ticker,
      'EV/Rev': s.evRevenue,
      'P/S': s.psRatio,
      'EV/EBITDA': s.evEbitda,
    })).filter(d => d['EV/Rev'] || d['P/S'])
  }, [indexStocks])

  return (
    <div className="space-y-6">
      {/* Index header */}
      <div className="card p-5">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-ftp-accent/10 flex items-center justify-center">
              <Layers size={18} className="text-ftp-accent" />
            </div>
            <div>
              <input
                value={indexName}
                onChange={e => setIndexName(e.target.value)}
                className="text-lg font-bold text-ftp-navy bg-transparent border-b border-transparent hover:border-ftp-border focus:border-ftp-accent focus:outline-none transition-colors"
              />
              <p className="text-xs text-gray-400 mt-0.5">
                {indexTickers.length} stocks selected · Click any stock's <span className="font-mono bg-gray-100 px-1 rounded">+</span> to add
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onClearIndex}
              className="btn-secondary flex items-center gap-1.5 text-red-500 border-red-100 hover:bg-red-50"
            >
              <Trash2 size={14} />
              Clear
            </button>
            <button className="btn-primary flex items-center gap-1.5">
              <Save size={14} />
              Export
            </button>
          </div>
        </div>
      </div>

      {indexStocks.length === 0 ? (
        /* Empty state */
        <div className="card p-16 text-center">
          <div className="w-14 h-14 rounded-xl bg-ftp-light flex items-center justify-center mx-auto mb-4">
            <BarChart2 size={24} className="text-gray-400" />
          </div>
          <h3 className="text-gray-700 font-semibold text-base mb-1">Build Your FinTech Index</h3>
          <p className="text-gray-400 text-sm max-w-sm mx-auto mb-6">
            Navigate to <strong>Sector Comps</strong> and click the <strong>+</strong> button next to any stock to add it to your index, or search below.
          </p>
          {/* Quick search in empty state */}
          <div className="max-w-sm mx-auto relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search stocks to add..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-sm border border-ftp-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-ftp-accent/20 focus:border-ftp-accent"
            />
            {searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-ftp-border rounded-lg shadow-lg z-20 overflow-hidden">
                {searchResults.map(s => {
                  const colors = getSectorColor(s.sector)
                  return (
                    <button
                      key={s.ticker}
                      onClick={() => { onToggleIndex(s.ticker); setSearchQuery('') }}
                      className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-ftp-light text-left"
                    >
                      <div>
                        <span className="font-mono font-semibold text-ftp-navy text-sm">{s.ticker}</span>
                        <span className="text-gray-500 text-sm ml-2">{s.name}</span>
                      </div>
                      <span className="sector-badge text-xs" style={{ backgroundColor: colors.bg, color: colors.color }}>
                        {getSectorLabel(s.sector)}
                      </span>
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      ) : (
        <>
          {/* Aggregate Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <MetricCard
              label="Total Market Cap"
              value={formatMarketCap(stats.totalMktCap)}
              subLabel={`${stats.count} companies`}
              color="blue"
              icon={DollarSign}
            />
            <MetricCard
              label="Avg EV / Revenue"
              value={formatMultiple(stats.avgEvRevenue)}
              subLabel="Median multiple"
              color="purple"
              icon={BarChart2}
            />
            <MetricCard
              label="Avg Rev Growth"
              value={formatPercent(stats.avgRevenueGrowth)}
              subLabel="LTM revenue growth"
              color="green"
              icon={TrendingUp}
            />
            <MetricCard
              label="Avg Gross Margin"
              value={formatPercent(stats.avgGrossMargin)}
              subLabel="Across index"
              color="amber"
              icon={Activity}
            />
          </div>

          {/* Secondary metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="card p-4">
              <p className="text-xs text-gray-500 font-medium mb-1">Avg P/E</p>
              <p className="text-xl font-bold text-gray-800">{formatMultiple(stats.avgPe)}</p>
            </div>
            <div className="card p-4">
              <p className="text-xs text-gray-500 font-medium mb-1">Avg EV/EBITDA</p>
              <p className="text-xl font-bold text-gray-800">{formatMultiple(stats.avgEvEbitda)}</p>
            </div>
            <div className="card p-4">
              <p className="text-xs text-gray-500 font-medium mb-1">Avg NTM Rev Growth</p>
              <p className="text-xl font-bold text-gray-800">{formatPercent(stats.avgNtmGrowth)}</p>
            </div>
            <div className="card p-4">
              <p className="text-xs text-gray-500 font-medium mb-1">Companies</p>
              <p className="text-xl font-bold text-gray-800">{stats.count}</p>
            </div>
          </div>

          {/* Charts row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* EV/Revenue chart */}
            {multiplesData.length > 0 && (
              <div className="card p-5">
                <h3 className="text-sm font-semibold text-gray-800 mb-4">EV/Revenue & P/S by Company</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={multiplesData} margin={{ top: 0, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F0F4FA" />
                    <XAxis dataKey="ticker" tick={{ fontSize: 11, fontFamily: 'monospace', fontWeight: 600 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip
                      contentStyle={{ fontSize: 12, border: '1px solid #E2E8F0', borderRadius: 8 }}
                      formatter={(v, name) => [v ? `${v.toFixed(1)}x` : '—', name]}
                    />
                    <Legend iconSize={10} wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="EV/Rev" fill="#2563EB" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="P/S" fill="#7C3AED" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}

            {/* Sector breakdown */}
            {sectorBreakdown.length > 0 && (
              <div className="card p-5">
                <h3 className="text-sm font-semibold text-gray-800 mb-4">Sector Breakdown</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart
                    data={sectorBreakdown}
                    layout="vertical"
                    margin={{ top: 0, right: 30, left: 10, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#F0F4FA" horizontal={false} />
                    <XAxis type="number" tick={{ fontSize: 11 }} allowDecimals={false} />
                    <YAxis
                      type="category"
                      dataKey="sector"
                      tick={{ fontSize: 10 }}
                      width={90}
                    />
                    <Tooltip
                      contentStyle={{ fontSize: 12, border: '1px solid #E2E8F0', borderRadius: 8 }}
                      formatter={(v) => [`${v} companies`, 'Count']}
                    />
                    <Bar dataKey="count" radius={[0, 3, 3, 0]}>
                      {sectorBreakdown.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* Stock table with search add */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-ftp-border flex items-center justify-between gap-3 flex-wrap">
              <h3 className="text-sm font-semibold text-gray-800">Index Holdings</h3>
              {/* Inline search to add more */}
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Add stock to index..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="pl-8 pr-4 py-2 text-sm border border-ftp-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-ftp-accent/20 focus:border-ftp-accent w-52"
                />
                {searchResults.length > 0 && (
                  <div className="absolute top-full right-0 mt-1 bg-white border border-ftp-border rounded-lg shadow-lg z-20 overflow-hidden w-72">
                    {searchResults.map(s => {
                      const colors = getSectorColor(s.sector)
                      return (
                        <button
                          key={s.ticker}
                          onClick={() => { onToggleIndex(s.ticker); setSearchQuery('') }}
                          className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-ftp-light text-left border-b border-gray-50 last:border-0"
                        >
                          <div>
                            <span className="font-mono font-semibold text-ftp-navy text-sm">{s.ticker}</span>
                            <span className="text-gray-500 text-xs ml-2">{s.name}</span>
                          </div>
                          <PlusCircle size={14} className="text-ftp-accent flex-shrink-0" />
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            </div>
            <StockTable
              stocks={indexStocks}
              showSectorColumn={true}
              indexTickers={indexTickers}
              onToggleIndex={onToggleIndex}
            />
          </div>
        </>
      )}
    </div>
  )
}
