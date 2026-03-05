import React, { useState } from 'react'
import { ChevronDown, ChevronRight, TrendingUp, TrendingDown } from 'lucide-react'
import StockTable from './StockTable'
import { SECTORS, STOCKS, getSectorColor, formatMultiple, formatPercent } from '../../data/stockData'

function SectorSummaryCard({ sector, stocks }) {
  const colors = getSectorColor(sector.id)
  const validEvRev = stocks.filter(s => s.evRevenue !== null)
  const validGrowth = stocks.filter(s => s.revenueGrowth !== null)
  const medEvRev = validEvRev.length ? (validEvRev.reduce((a, s) => a + s.evRevenue, 0) / validEvRev.length).toFixed(1) : null
  const medGrowth = validGrowth.length ? (validGrowth.reduce((a, s) => a + s.revenueGrowth, 0) / validGrowth.length).toFixed(1) : null
  const totalMktCap = stocks.reduce((a, s) => a + s.marketCap, 0)

  return (
    <div className="flex items-center gap-3">
      <div className="text-sm text-gray-500">
        <span className="font-medium text-gray-700">{stocks.length}</span> cos
      </div>
      <div className="text-sm text-gray-500 hidden sm:block">
        <span className="font-medium text-gray-700">
          {totalMktCap >= 1000 ? `$${(totalMktCap / 1000).toFixed(1)}T` : `$${totalMktCap.toFixed(0)}B`}
        </span> mkt cap
      </div>
      {medEvRev && (
        <div className="text-sm text-gray-500 hidden md:block">
          <span className="font-medium text-gray-700">{medEvRev}x</span> avg EV/Rev
        </div>
      )}
      {medGrowth && (
        <div className={`text-sm hidden lg:block ${parseFloat(medGrowth) > 0 ? 'text-emerald-600' : 'text-red-500'}`}>
          <span className="font-medium">{parseFloat(medGrowth) > 0 ? '+' : ''}{medGrowth}%</span> avg growth
        </div>
      )}
    </div>
  )
}

function SectorSection({ sector, stocks, indexTickers, onToggleIndex }) {
  const [expanded, setExpanded] = useState(true)
  const colors = getSectorColor(sector.id)

  return (
    <div className="card overflow-hidden">
      {/* Sector header */}
      <button
        onClick={() => setExpanded(e => !e)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-ftp-light transition-colors"
      >
        <div className="flex items-center gap-3">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: colors.color }}
          />
          <span className="font-semibold text-gray-800 text-base">{sector.label}</span>
          <SectorSummaryCard sector={sector} stocks={stocks} />
        </div>
        <div className="flex items-center gap-2 text-gray-400">
          {expanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
        </div>
      </button>

      {/* Table */}
      {expanded && (
        <div className="border-t border-ftp-border">
          <StockTable
            stocks={stocks}
            indexTickers={indexTickers}
            onToggleIndex={onToggleIndex}
          />
        </div>
      )}
    </div>
  )
}

export default function SectorComps({ indexTickers, onToggleIndex }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeSectors, setActiveSectors] = useState(new Set(SECTORS.map(s => s.id)))

  const toggleSector = (id) => {
    setActiveSectors(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div className="space-y-4">
      {/* Sector filter chips */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActiveSectors(new Set(SECTORS.map(s => s.id)))}
          className="text-xs px-3 py-1.5 rounded-full bg-ftp-navy text-white font-medium"
        >
          All Sectors
        </button>
        {SECTORS.map(s => {
          const colors = getSectorColor(s.id)
          const active = activeSectors.has(s.id)
          return (
            <button
              key={s.id}
              onClick={() => toggleSector(s.id)}
              className={`
                text-xs px-3 py-1.5 rounded-full font-medium transition-all border
                ${active ? 'text-white border-transparent' : 'bg-white border-gray-200 text-gray-600'}
              `}
              style={active ? { backgroundColor: colors.color, borderColor: colors.color } : {}}
            >
              {s.label}
            </button>
          )
        })}
      </div>

      {/* Sector tables */}
      <div className="space-y-4">
        {SECTORS.filter(s => activeSectors.has(s.id)).map(sector => {
          const stocks = STOCKS.filter(s => s.sector === sector.id)
          if (stocks.length === 0) return null
          return (
            <SectorSection
              key={sector.id}
              sector={sector}
              stocks={stocks}
              indexTickers={indexTickers}
              onToggleIndex={onToggleIndex}
            />
          )
        })}
      </div>
    </div>
  )
}
