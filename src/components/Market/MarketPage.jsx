import React, { useState } from 'react'
import { BarChart2, Layers, TrendingUp, DollarSign, Activity } from 'lucide-react'
import SectorComps from './SectorComps'
import IndexBuilder from './IndexBuilder'
import { STOCKS, SECTORS, formatMultiple, formatPercent, formatMarketCap } from '../../data/stockData'

const MARKET_TABS = [
  { id: 'comps', label: 'Sector Comps', icon: BarChart2, description: 'Browse FinTech stocks by sector with trading multiples' },
  { id: 'index', label: 'My Index', icon: Layers, description: 'Build a custom FinTech index and track aggregate metrics' },
]

function MarketOverviewBar() {
  const totalMktCap = STOCKS.reduce((a, s) => a + s.marketCap, 0)
  const avgEvRev = STOCKS.filter(s => s.evRevenue).reduce((a, s) => a + s.evRevenue, 0) / STOCKS.filter(s => s.evRevenue).length
  const avgGrowth = STOCKS.filter(s => s.revenueGrowth).reduce((a, s) => a + s.revenueGrowth, 0) / STOCKS.filter(s => s.revenueGrowth).length
  const gainers = STOCKS.filter(s => s.change > 0).length
  const losers = STOCKS.filter(s => s.change < 0).length

  return (
    <div className="bg-ftp-navy/5 border-b border-ftp-border">
      <div className="max-w-screen-2xl mx-auto px-6 py-3">
        <div className="flex items-center gap-6 overflow-x-auto text-sm flex-wrap">
          <div className="flex items-center gap-2 flex-shrink-0">
            <DollarSign size={14} className="text-gray-400" />
            <span className="text-gray-500">Universe Mkt Cap:</span>
            <span className="font-semibold text-gray-800">
              {totalMktCap >= 1000 ? `$${(totalMktCap / 1000).toFixed(1)}T` : `$${totalMktCap.toFixed(0)}B`}
            </span>
          </div>
          <div className="w-px h-4 bg-gray-200 flex-shrink-0" />
          <div className="flex items-center gap-2 flex-shrink-0">
            <BarChart2 size={14} className="text-gray-400" />
            <span className="text-gray-500">Avg EV/Rev:</span>
            <span className="font-semibold text-gray-800">{avgEvRev.toFixed(1)}x</span>
          </div>
          <div className="w-px h-4 bg-gray-200 flex-shrink-0" />
          <div className="flex items-center gap-2 flex-shrink-0">
            <TrendingUp size={14} className="text-gray-400" />
            <span className="text-gray-500">Avg Rev Growth:</span>
            <span className="font-semibold text-emerald-600">+{avgGrowth.toFixed(1)}%</span>
          </div>
          <div className="w-px h-4 bg-gray-200 flex-shrink-0" />
          <div className="flex items-center gap-2 flex-shrink-0">
            <Activity size={14} className="text-gray-400" />
            <span className="text-gray-500">Today:</span>
            <span className="font-semibold text-emerald-600">{gainers} ▲</span>
            <span className="font-semibold text-red-500">{losers} ▼</span>
          </div>
          <div className="w-px h-4 bg-gray-200 flex-shrink-0" />
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-gray-500">Coverage:</span>
            <span className="font-semibold text-gray-800">{STOCKS.length} stocks · {SECTORS.length} sectors</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function MarketPage({ indexTickers, onToggleIndex, onClearIndex }) {
  const [activeMarketTab, setActiveMarketTab] = useState('comps')

  return (
    <div>
      {/* Market overview ticker bar */}
      <MarketOverviewBar />

      {/* Sub-tab nav */}
      <div className="bg-white border-b border-ftp-border">
        <div className="max-w-screen-2xl mx-auto px-6">
          <div className="flex gap-1">
            {MARKET_TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveMarketTab(id)}
                className={`
                  flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-all
                  ${activeMarketTab === id
                    ? 'border-ftp-accent text-ftp-accent'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-200'
                  }
                `}
              >
                <Icon size={15} />
                {label}
                {id === 'index' && indexTickers.length > 0 && (
                  <span className="ml-1 bg-ftp-accent text-white text-xs px-1.5 py-0.5 rounded-full leading-none">
                    {indexTickers.length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-screen-2xl mx-auto px-6 py-6">
        {activeMarketTab === 'comps' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">FinTech Sector Comps</h2>
                <p className="text-sm text-gray-500 mt-0.5">
                  Trading multiples for {STOCKS.length} public FinTech companies across {SECTORS.length} sectors.
                  Click <span className="font-mono bg-gray-100 px-1 rounded text-xs">+</span> to add to your custom index.
                </p>
              </div>
            </div>
            <SectorComps
              indexTickers={indexTickers}
              onToggleIndex={onToggleIndex}
            />
          </div>
        )}

        {activeMarketTab === 'index' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-800">Custom FinTech Index Builder</h2>
              <p className="text-sm text-gray-500 mt-0.5">
                Build a custom basket of FinTech stocks and view aggregate trading multiples and metrics.
              </p>
            </div>
            <IndexBuilder
              indexTickers={indexTickers}
              onToggleIndex={onToggleIndex}
              onClearIndex={onClearIndex}
            />
          </div>
        )}
      </div>
    </div>
  )
}
