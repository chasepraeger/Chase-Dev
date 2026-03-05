import React, { useState } from 'react'
import { ArrowUpDown, ArrowUp, ArrowDown, Plus, Check } from 'lucide-react'
import { formatMultiple, formatPercent, formatMarketCap, getSectorLabel, getSectorColor } from '../../data/stockData'

const COLUMNS = [
  { key: 'ticker', label: 'Ticker', sortable: true, sticky: true },
  { key: 'name', label: 'Company', sortable: true },
  { key: 'marketCap', label: 'Mkt Cap', sortable: true, format: v => formatMarketCap(v) },
  { key: 'price', label: 'Price', sortable: true, format: v => `$${v.toFixed(2)}` },
  { key: 'change', label: '1D Chg', sortable: true, format: v => formatPercent(v), colored: true },
  { key: 'evRevenue', label: 'EV/Rev', sortable: true, format: v => formatMultiple(v) },
  { key: 'evEbitda', label: 'EV/EBITDA', sortable: true, format: v => formatMultiple(v) },
  { key: 'pe', label: 'P/E', sortable: true, format: v => formatMultiple(v) },
  { key: 'psRatio', label: 'P/S', sortable: true, format: v => formatMultiple(v) },
  { key: 'revenueGrowth', label: 'Rev Grwth', sortable: true, format: v => formatPercent(v), colored: true },
  { key: 'ntmRevGrowth', label: 'NTM Rev Grwth', sortable: true, format: v => formatPercent(v), colored: true },
  { key: 'grossMargin', label: 'Gross Mgn', sortable: true, format: v => formatPercent(v) },
]

export default function StockTable({ stocks, showSectorColumn = false, indexTickers = [], onToggleIndex }) {
  const [sortKey, setSortKey] = useState('marketCap')
  const [sortDir, setSortDir] = useState('desc')

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortDir('desc')
    }
  }

  const sorted = [...stocks].sort((a, b) => {
    const av = a[sortKey]
    const bv = b[sortKey]
    if (av === null || av === undefined) return 1
    if (bv === null || bv === undefined) return -1
    if (typeof av === 'string') return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av)
    return sortDir === 'asc' ? av - bv : bv - av
  })

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-max text-sm">
        <thead>
          <tr>
            {onToggleIndex && (
              <th className="table-header w-10">
                <span className="sr-only">Add to Index</span>
              </th>
            )}
            {showSectorColumn && (
              <th className="table-header">Sector</th>
            )}
            {COLUMNS.map(col => (
              <th
                key={col.key}
                className={`table-header ${col.sortable ? 'cursor-pointer hover:bg-gray-100 select-none' : ''}`}
                onClick={() => col.sortable && handleSort(col.key)}
              >
                <div className="flex items-center gap-1">
                  {col.label}
                  {col.sortable && (
                    <span className="text-gray-400">
                      {sortKey === col.key ? (
                        sortDir === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />
                      ) : (
                        <ArrowUpDown size={12} />
                      )}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((stock) => {
            const inIndex = indexTickers.includes(stock.ticker)
            const sectorColors = getSectorColor(stock.sector)
            return (
              <tr key={stock.ticker} className="table-row">
                {onToggleIndex && (
                  <td className="table-cell w-10">
                    <button
                      onClick={() => onToggleIndex(stock.ticker)}
                      className={`
                        w-6 h-6 rounded flex items-center justify-center transition-colors
                        ${inIndex
                          ? 'bg-ftp-accent text-white'
                          : 'bg-gray-100 text-gray-400 hover:bg-ftp-light hover:text-ftp-accent'
                        }
                      `}
                      title={inIndex ? 'Remove from index' : 'Add to index'}
                    >
                      {inIndex ? <Check size={12} /> : <Plus size={12} />}
                    </button>
                  </td>
                )}
                {showSectorColumn && (
                  <td className="table-cell">
                    <span
                      className="sector-badge"
                      style={{ backgroundColor: sectorColors.bg, color: sectorColors.color }}
                    >
                      {getSectorLabel(stock.sector)}
                    </span>
                  </td>
                )}
                {COLUMNS.map(col => {
                  const val = stock[col.key]
                  const formatted = col.format ? col.format(val) : val
                  let textClass = 'text-gray-700'
                  if (col.colored && val !== null && val !== undefined) {
                    textClass = val > 0 ? 'text-emerald-600 font-medium' : val < 0 ? 'text-red-500 font-medium' : 'text-gray-500'
                  }
                  return (
                    <td key={col.key} className={`table-cell ${textClass}`}>
                      {col.key === 'ticker' ? (
                        <span className="font-mono font-semibold text-ftp-navy">{val}</span>
                      ) : col.key === 'name' ? (
                        <span className="font-medium text-gray-800">{val}</span>
                      ) : (
                        formatted
                      )}
                    </td>
                  )
                })}
              </tr>
            )
          })}
        </tbody>
      </table>
      {stocks.length === 0 && (
        <div className="py-12 text-center text-gray-400 text-sm">No stocks to display</div>
      )}
    </div>
  )
}
