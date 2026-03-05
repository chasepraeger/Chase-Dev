import React from 'react'
import { Clock, ExternalLink, Tag, FileText } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

const CATEGORY_STYLES = {
  deals: { bg: 'bg-blue-100', text: 'text-blue-700' },
  ipo: { bg: 'bg-purple-100', text: 'text-purple-700' },
  funding: { bg: 'bg-green-100', text: 'text-green-700' },
  regulation: { bg: 'bg-red-100', text: 'text-red-700' },
  research: { bg: 'bg-amber-100', text: 'text-amber-700' },
  payments: { bg: 'bg-cyan-100', text: 'text-cyan-700' },
  banking: { bg: 'bg-indigo-100', text: 'text-indigo-700' },
  crypto: { bg: 'bg-orange-100', text: 'text-orange-700' },
}

const CATEGORY_LABELS = {
  deals: 'M&A & Deals',
  ipo: 'IPO',
  funding: 'Funding',
  regulation: 'Regulation',
  research: 'Research',
  payments: 'Payments',
  banking: 'Banking',
  crypto: 'Crypto',
}

export default function NewsCard({ article }) {
  const style = CATEGORY_STYLES[article.category] || { bg: 'bg-gray-100', text: 'text-gray-700' }
  const timeAgo = formatDistanceToNow(new Date(article.timestamp), { addSuffix: true })

  return (
    <article className={`
      card p-5 hover:shadow-md transition-all cursor-pointer group news-card-enter
      ${article.isFTPReport ? 'border-l-4 border-l-ftp-gold' : ''}
    `}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          {/* Header row */}
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            {article.isBreaking && (
              <span className="inline-flex items-center gap-1 bg-red-600 text-white text-xs font-semibold px-2 py-0.5 rounded">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                BREAKING
              </span>
            )}
            {article.isFTPReport && (
              <span className="inline-flex items-center gap-1 bg-ftp-gold text-ftp-navy text-xs font-semibold px-2 py-0.5 rounded">
                <FileText size={10} />
                FTP REPORT
              </span>
            )}
            <span className={`sector-badge ${style.bg} ${style.text}`}>
              {CATEGORY_LABELS[article.category]}
            </span>
            <span className="text-xs text-gray-400 font-medium">{article.source}</span>
          </div>

          {/* Headline */}
          <h3 className="text-gray-900 font-semibold text-base leading-snug mb-2 group-hover:text-ftp-accent transition-colors">
            {article.headline}
          </h3>

          {/* Summary */}
          <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
            {article.summary}
          </p>

          {/* Tags */}
          <div className="flex items-center gap-3 mt-3 flex-wrap">
            <div className="flex items-center gap-1 flex-wrap">
              {article.tags.slice(0, 4).map(tag => (
                <span key={tag} className="inline-flex items-center text-xs text-gray-400 bg-gray-50 border border-gray-100 rounded px-1.5 py-0.5">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right meta */}
        <div className="flex flex-col items-end gap-2 flex-shrink-0">
          <ExternalLink size={14} className="text-gray-300 group-hover:text-ftp-accent transition-colors" />
          <div className="flex items-center gap-1 text-xs text-gray-400 whitespace-nowrap">
            <Clock size={11} />
            <span>{timeAgo}</span>
          </div>
          <span className="text-xs text-gray-400 whitespace-nowrap">{article.readTime} min read</span>
        </div>
      </div>
    </article>
  )
}
