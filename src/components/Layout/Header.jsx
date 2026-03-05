import React from 'react'

export default function Header() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <header className="bg-ftp-navy border-b border-blue-900">
      <div className="max-w-screen-2xl mx-auto px-6 py-0">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-ftp-gold rounded flex items-center justify-center">
                <span className="text-ftp-navy font-bold text-sm leading-none">FT</span>
              </div>
              <div>
                <div className="text-white font-semibold text-base leading-tight tracking-wide">
                  FT Partners
                </div>
                <div className="text-blue-300 text-xs leading-tight">
                  FinTech Repository
                </div>
              </div>
            </div>
          </div>

          {/* Center badge */}
          <div className="hidden md:flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-blue-900/50 border border-blue-700/50 text-blue-200 text-xs px-3 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Live Market Data
            </span>
          </div>

          {/* Date + info */}
          <div className="flex items-center gap-4">
            <span className="text-blue-300 text-xs hidden sm:block">{today}</span>
            <div className="flex items-center gap-2 text-xs text-blue-300">
              <span className="hidden md:inline">Powered by</span>
              <span className="text-white font-medium">FT Partners Research</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
