'use client'

import { useState, useEffect } from 'react'
import Terminal from './components/Terminal'
import BentoGrid from './components/BentoGrid'

// ─── Welcome Screen ───────────────────────────────────────────────────────────

function WelcomeScreen({ onSelect }) {
  useEffect(() => {
    const handler = (e) => {
      if (e.key === '1') onSelect('dev')
      if (e.key === '2') onSelect('business')
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onSelect])

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center font-mono px-6">
      <div className="w-full max-w-lg space-y-10">

        {/* Greeting */}
        <div className="space-y-2">
          <p className="text-2xl font-bold text-green-300 leading-snug">
            Hi! Welcome to Ayaz&apos;s space
          </p>
          <p className="text-zinc-400">Thanks for visiting</p>
          <p className="text-zinc-400 pt-2">How do you prefer to interact with me?</p>
        </div>

        {/* Mode options */}
        <div className="space-y-3">
          <button
            onClick={() => onSelect('dev')}
            className="w-full text-left px-5 py-4 border border-green-800 text-green-400 rounded-lg hover:bg-green-900/20 hover:border-green-500 transition-colors cursor-pointer"
          >
            <span className="text-yellow-400 font-bold">1)</span>
            {' '}Dev Mode
            <span className="text-zinc-500 text-sm ml-2">— Terminal Interface</span>
          </button>

          <button
            onClick={() => onSelect('business')}
            className="w-full text-left px-5 py-4 border border-blue-800 text-blue-400 rounded-lg hover:bg-blue-900/20 hover:border-blue-400 transition-colors cursor-pointer"
          >
            <span className="text-yellow-400 font-bold">2)</span>
            {' '}Business Mode
            <span className="text-zinc-500 text-sm ml-2">— Executive Bento Grid</span>
          </button>
        </div>

        <p className="text-zinc-700 text-xs text-center">
          Press <span className="text-zinc-500">1</span> or <span className="text-zinc-500">2</span> on your keyboard to select
        </p>
      </div>
    </div>
  )
}

// ─── App shell ────────────────────────────────────────────────────────────────

export default function Home() {
  const [mode, setMode] = useState('welcome') // 'welcome' | 'dev' | 'business'

  if (mode === 'dev') {
    return <Terminal onSwitch={() => setMode('welcome')} onSwitchToBusiness={() => setMode('business')} />
  }

  if (mode === 'business') {
    return <BentoGrid onSwitch={() => setMode('dev')} />
  }

  return <WelcomeScreen onSelect={setMode} />
}
