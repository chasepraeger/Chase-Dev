import React, { useState, useCallback } from 'react'
import Header from './components/Layout/Header'
import TabNav from './components/Layout/TabNav'
import NewsStream from './components/News/NewsStream'
import MarketPage from './components/Market/MarketPage'

export default function App() {
  const [activeTab, setActiveTab] = useState('news')
  const [indexTickers, setIndexTickers] = useState([])

  const handleToggleIndex = useCallback((ticker) => {
    setIndexTickers(prev =>
      prev.includes(ticker)
        ? prev.filter(t => t !== ticker)
        : [...prev, ticker]
    )
  }, [])

  const handleClearIndex = useCallback(() => {
    setIndexTickers([])
  }, [])

  return (
    <div className="min-h-screen bg-ftp-light flex flex-col">
      <Header />
      <TabNav activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="flex-1">
        {activeTab === 'news' && <NewsStream />}
        {activeTab === 'market' && (
          <MarketPage
            indexTickers={indexTickers}
            onToggleIndex={handleToggleIndex}
            onClearIndex={handleClearIndex}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-ftp-border mt-auto">
        <div className="max-w-screen-2xl mx-auto px-6 py-4 flex items-center justify-between text-xs text-gray-400 flex-wrap gap-2">
          <span>© {new Date().getFullYear()} FT Partners. All rights reserved.</span>
          <span className="flex items-center gap-1">
            Data for informational purposes only. Not investment advice.
          </span>
        </div>
      </footer>
    </div>
  )
}
