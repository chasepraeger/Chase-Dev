import React from 'react'
import { Newspaper, BarChart2, BookOpen } from 'lucide-react'

const TABS = [
  { id: 'news', label: 'FinTech News & Research', icon: Newspaper },
  { id: 'market', label: 'Market', icon: BarChart2 },
]

export default function TabNav({ activeTab, onTabChange }) {
  return (
    <div className="bg-white border-b border-ftp-border sticky top-0 z-30 shadow-sm">
      <div className="max-w-screen-2xl mx-auto px-6">
        <nav className="flex gap-1" aria-label="Main navigation">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => onTabChange(id)}
              className={`
                flex items-center gap-2 px-5 py-4 text-sm font-medium transition-all border-b-2 -mb-px
                ${activeTab === id
                  ? 'border-ftp-accent text-ftp-accent'
                  : 'border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300'
                }
              `}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </nav>
      </div>
    </div>
  )
}
