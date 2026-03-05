import React, { useState, useMemo } from 'react'
import { Search, Filter, RefreshCw, FileText, TrendingUp, Rss } from 'lucide-react'
import NewsCard from './NewsCard'
import { SAMPLE_NEWS, NEWS_CATEGORIES } from '../../data/newsData'

export default function NewsStream() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('newest')

  const filteredNews = useMemo(() => {
    let items = [...SAMPLE_NEWS]

    // Filter by category
    if (activeCategory !== 'all') {
      items = items.filter(n => n.category === activeCategory)
    }

    // Filter by search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      items = items.filter(n =>
        n.headline.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.tags.some(t => t.toLowerCase().includes(q)) ||
        n.source.toLowerCase().includes(q)
      )
    }

    // Sort
    if (sortBy === 'newest') {
      items.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    } else if (sortBy === 'ftp') {
      items.sort((a, b) => (b.isFTPReport ? 1 : 0) - (a.isFTPReport ? 1 : 0))
    }

    return items
  }, [activeCategory, searchQuery, sortBy])

  const ftpReportCount = SAMPLE_NEWS.filter(n => n.isFTPReport).length
  const breakingCount = SAMPLE_NEWS.filter(n => n.isBreaking).length

  return (
    <div className="max-w-screen-2xl mx-auto px-6 py-6">
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">

        {/* Main feed */}
        <div className="xl:col-span-3 space-y-4">
          {/* Search + Sort bar */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="relative flex-1 min-w-[200px]">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search news, reports, companies..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 text-sm border border-ftp-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-ftp-accent/20 focus:border-ftp-accent"
              />
            </div>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="text-sm border border-ftp-border rounded-lg px-3 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-ftp-accent/20"
            >
              <option value="newest">Newest First</option>
              <option value="ftp">FTP Reports First</option>
            </select>
            <button
              className="btn-secondary flex items-center gap-2"
              title="Refresh"
            >
              <RefreshCw size={14} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>

          {/* Category filter tabs */}
          <div className="flex gap-1 flex-wrap">
            {NEWS_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`
                  px-3 py-1.5 rounded-full text-xs font-medium transition-colors
                  ${activeCategory === cat.id
                    ? 'bg-ftp-accent text-white'
                    : 'bg-white text-gray-600 border border-ftp-border hover:bg-ftp-light hover:text-gray-800'
                  }
                `}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Result count */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">
              Showing <span className="font-semibold text-gray-800">{filteredNews.length}</span> articles
            </p>
          </div>

          {/* News cards */}
          <div className="space-y-3">
            {filteredNews.length === 0 ? (
              <div className="card p-12 text-center">
                <Search size={32} className="mx-auto text-gray-300 mb-3" />
                <p className="text-gray-500 font-medium">No articles found</p>
                <p className="text-gray-400 text-sm mt-1">Try adjusting your search or filter</p>
              </div>
            ) : (
              filteredNews.map(article => (
                <NewsCard key={article.id} article={article} />
              ))
            )}
          </div>
        </div>

        {/* Right sidebar */}
        <div className="xl:col-span-1 space-y-4">
          {/* Stats */}
          <div className="card p-4 space-y-3">
            <h3 className="text-sm font-semibold text-gray-800 flex items-center gap-2">
              <Rss size={14} className="text-ftp-accent" />
              Feed Overview
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-ftp-light rounded-lg p-3">
                <div className="text-xl font-bold text-ftp-navy">{SAMPLE_NEWS.length}</div>
                <div className="text-xs text-gray-500">Total Articles</div>
              </div>
              <div className="bg-red-50 rounded-lg p-3">
                <div className="text-xl font-bold text-red-600">{breakingCount}</div>
                <div className="text-xs text-gray-500">Breaking</div>
              </div>
              <div className="bg-amber-50 rounded-lg p-3">
                <div className="text-xl font-bold text-amber-700">{ftpReportCount}</div>
                <div className="text-xs text-gray-500">FTP Reports</div>
              </div>
              <div className="bg-emerald-50 rounded-lg p-3">
                <div className="text-xl font-bold text-emerald-600">Live</div>
                <div className="text-xs text-gray-500">Feed Status</div>
              </div>
            </div>
          </div>

          {/* FTP Research Reports */}
          <div className="card p-4 space-y-3">
            <h3 className="text-sm font-semibold text-gray-800 flex items-center gap-2">
              <FileText size={14} className="text-ftp-gold" />
              FTP Research Reports
            </h3>
            <div className="space-y-2">
              {SAMPLE_NEWS.filter(n => n.isFTPReport).map(article => (
                <div key={article.id} className="p-2.5 rounded-lg bg-amber-50 border border-amber-100 hover:bg-amber-100 cursor-pointer transition-colors">
                  <p className="text-xs font-medium text-gray-800 leading-snug line-clamp-2">
                    {article.headline}
                  </p>
                  <p className="text-xs text-amber-700 mt-1">{article.readTime} min read</p>
                </div>
              ))}
            </div>
          </div>

          {/* Trending Topics */}
          <div className="card p-4 space-y-3">
            <h3 className="text-sm font-semibold text-gray-800 flex items-center gap-2">
              <TrendingUp size={14} className="text-ftp-accent" />
              Trending Topics
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {['AI in FinTech', 'Open Banking', 'BNPL', 'Neobanks', 'IPO Watch', 'Crypto Recovery', 'CFPB', 'B2B FinTech', 'Embedded Finance', 'RegTech'].map(topic => (
                <button
                  key={topic}
                  onClick={() => setSearchQuery(topic)}
                  className="text-xs bg-white border border-ftp-border text-gray-600 px-2 py-1 rounded hover:bg-ftp-light hover:border-ftp-accent hover:text-ftp-accent transition-colors"
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          {/* Sources */}
          <div className="card p-4 space-y-3">
            <h3 className="text-sm font-semibold text-gray-800">Top Sources</h3>
            <div className="space-y-1.5">
              {[
                { name: 'FT Partners Research', count: 3, isFTP: true },
                { name: 'Bloomberg', count: 2 },
                { name: 'Financial Times', count: 2 },
                { name: 'American Banker', count: 2 },
                { name: 'Axios Pro', count: 2 },
                { name: 'PYMNTS.com', count: 1 },
              ].map(source => (
                <div key={source.name} className="flex items-center justify-between">
                  <span className={`text-xs ${source.isFTP ? 'text-ftp-gold font-semibold' : 'text-gray-600'}`}>
                    {source.name}
                  </span>
                  <span className="text-xs text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded">
                    {source.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
