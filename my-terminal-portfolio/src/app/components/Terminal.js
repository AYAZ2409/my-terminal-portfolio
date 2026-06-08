'use client'

import { useState, useRef, useEffect, useCallback } from 'react'

// ─── Reusable clickable command tag ──────────────────────────────────────────

function CmdTag({ cmd, onClick }) {
  return (
    <button
      onClick={(e) => { e.stopPropagation(); onClick(cmd) }}
      className="text-yellow-400 hover:text-yellow-200 hover:underline cursor-pointer font-mono text-left"
    >
      {cmd}
    </button>
  )
}

// ─── Navigation / links bar ───────────────────────────────────────────────────

function NavBar() {
  const companies = [
    { label: 'Totally Foxed Solutions', color: 'border-green-800 text-green-400' },
    { label: 'PwC',                     color: 'border-red-800 text-red-400' },
    { label: 'Oliver Wyman',            color: 'border-orange-800 text-orange-400' },
    { label: 'JSW Group',               color: 'border-blue-800 text-blue-400' },
  ]
  return (
    <div className="w-full flex items-center justify-between mb-4 px-1 flex-wrap gap-2">
      <div className="flex gap-2 flex-wrap">
        {companies.map(({ label, color }) => (
          <span
            key={label}
            className={`px-2 py-0.5 border ${color} text-xs rounded font-mono select-none`}
          >
            {label}
          </span>
        ))}
      </div>
      <a
        href="https://linkedin.com/in/ayaz-lakhani-802832168"
        target="_blank"
        rel="noopener noreferrer"
        className="px-3 py-1 border border-blue-600 text-blue-400 text-xs rounded hover:bg-blue-900/30 hover:border-blue-400 transition-colors font-mono"
        onClick={(e) => e.stopPropagation()}
      >
        [LinkedIn ↗]
      </a>
    </div>
  )
}

// ─── Command output blocks ────────────────────────────────────────────────────

function HelpOutput({ onCmd }) {
  const items = [
    ['about',    'profile — Senior Data Scientist | Pricing & GenAI'],
    ['skills',   'tech stack with proficiency indicators'],
    ['projects', 'Room Night Pricing, Pharma RAG, Fraud Detection'],
    ['exp',      'chronological career timeline'],
    ['edu',      'educational background'],
    ['clear',    'reset the terminal'],
    ['switch',   'return to the welcome screen'],
  ]
  return (
    <div className="mt-2 space-y-1">
      <p className="text-green-300">Available commands:</p>
      <p></p>
      {items.map(([cmd, desc]) => (
        <p key={cmd}>
          {'  '}
          <CmdTag cmd={cmd} onClick={onCmd} />
          <span className="text-zinc-500">{'  —  '}{desc}</span>
        </p>
      ))}
      <p></p>
      <p className="text-zinc-500 text-xs">Click any command above to run it.</p>
    </div>
  )
}

function AboutOutput() {
  return (
    <div className="mt-2 space-y-0.5">
      <p className="text-green-300 font-bold"># About Me</p>
      <p></p>
      <p><span className="text-green-400">Name:</span>{'      '}Ayaz Lakhani</p>
      <p><span className="text-green-400">Role:</span>{'      '}Senior Data Scientist | Pricing &amp; GenAI</p>
      <p></p>
      <p className="text-green-300 font-bold">## What I Do</p>
      <p></p>
      <p>5+ years in consulting and AI startups — pricing, fraud detection,</p>
      <p>and risk modelling. Proven track record building scalable ML pipelines,</p>
      <p>deploying GenAI solutions, and translating data into business impact.</p>
      <p></p>
      <p className="text-green-300 font-bold">## Core Stack</p>
      <p></p>
      <p><span className="text-yellow-400">Languages :</span>{'  '}Python · SQL</p>
      <p><span className="text-yellow-400">ML / AI   :</span>{'  '}Machine Learning · NLP · Deep Learning · RAG</p>
      <p><span className="text-yellow-400">Data Eng  :</span>{'  '}PySpark</p>
      <p><span className="text-yellow-400">Graph     :</span>{'  '}Neo4j</p>
      <p><span className="text-yellow-400">Infra     :</span>{'  '}FastAPI · AWS · Azure</p>
      <p></p>
      <p className="text-green-300 font-bold">## Currently</p>
      <p></p>
      <p>Open to senior IC roles in pricing science and GenAI.</p>
      <p>If you need rigorous ML that ships and earns, let&apos;s talk.</p>
      <p></p>
      <p><span className="text-green-400">Email:</span>{'    '}ayazlakhani24@gmail.com</p>
    </div>
  )
}

function SkillBar({ level }) {
  const filled = Math.round((level / 100) * 10)
  return (
    <span>
      <span className="text-green-600">{'['}</span>
      <span className="text-green-400">{'█'.repeat(filled)}</span>
      <span className="text-zinc-700">{'░'.repeat(10 - filled)}</span>
      <span className="text-green-600">{']'}</span>
    </span>
  )
}

function SystemStatusOutput() {
  const skills = [
    [10, 'Python',        'primary language — ML pipelines, data engineering'],
    [9,  'SQL',           'complex queries, schema design, optimisation'],
    [9,  'Machine Lrng',  'pricing, fraud detection, risk modelling'],
    [8,  'NLP',           'text classification, feature extraction, RAG'],
    [8,  'PySpark',       'large-scale distributed data processing'],
    [8,  'RAG',           'retrieval-augmented generation pipelines'],
    [8,  'FastAPI',       'async REST APIs, production microservices'],
    [7,  'Neo4j',         'graph modelling, Cypher queries, DB migration'],
    [7,  'AWS',           'S3, EC2, Redshift, RDS'],
    [7,  'Azure',         'Azure DevOps, cloud data engineering'],
    [7,  'Deep Learning', 'LSTM, Transformers, encoder models'],
  ]
  return (
    <div className="mt-2 space-y-1">
      <p className="text-green-300 font-bold">SYSTEM STATUS — Technical Stack</p>
      <p className="text-zinc-500 text-xs">bars indicate relative proficiency</p>
      <p></p>
      {skills.map(([level, name, note]) => (
        <p key={name}>
          <SkillBar level={level * 10} />
          {' '}
          <span className="text-yellow-400 inline-block" style={{ minWidth: '12ch' }}>{name}</span>
          <span className="text-zinc-400">— {note}</span>
        </p>
      ))}
    </div>
  )
}

function ProjectsOutput() {
  const projects = [
    {
      num: 1,
      name: 'Room Night Pricing Optimisation App',
      context: 'Totally Foxed Solutions',
      stack: 'Clustering · Bagging Regressors · FastAPI · AWS (S3, EC2, Redshift)',
      bullets: [
        'Lead end-to-end room night pricing app; clustering + bagging regressors for demand forecasting.',
        'Deployed Medallion architecture and inference pipelines on AWS S3.',
        'Group booking tool via FastAPI with caching; improved materialised revenue by 1.2% QoQ.',
      ],
    },
    {
      num: 2,
      name: 'Pharma RAG Chatbot (Biostats)',
      context: 'PwC US',
      stack: 'RAG · NLP · FastAPI',
      bullets: [
        'RAG-powered chatbot for pharmaceutical client regulatory documents.',
        'Cut customer query resolution time from 24 hours to 10 minutes.',
      ],
    },
    {
      num: 3,
      name: 'Commercial Auto Insurance Fraud Detection',
      context: 'PwC US Advisory (DIAC)',
      stack: 'NLP · SMOTE · Anomaly Detection · Python · SQL',
      bullets: [
        'NLP and anomaly detection on 65K insurance claim samples.',
        'Hypothesised to reduce cost per claim by 30%.',
      ],
    },
  ]
  return (
    <div className="mt-2 space-y-5">
      <p className="text-green-300">Loading projects_archive...</p>
      {projects.map(({ num, name, context, stack, bullets }) => (
        <div key={num} className="space-y-1">
          <p>
            <span className="text-yellow-400">[{num}]</span>{' '}
            <span className="text-green-300 font-bold">{name}</span>
          </p>
          <p className="ml-6 text-zinc-500">Context: {context}</p>
          <p className="ml-6 text-zinc-400">Stack  : {stack}</p>
          <p className="ml-6 text-zinc-600">{'─'.repeat(48)}</p>
          {bullets.map((line, i) => (
            <p key={i} className="ml-6 text-green-500">
              <span className="text-zinc-600">▸ </span>{line}
            </p>
          ))}
        </div>
      ))}
    </div>
  )
}

function ExperienceOutput() {
  const jobs = [
    {
      period: 'Aug 2025 – Present',
      company: 'Totally Foxed Solutions',
      subtext: '(AI startup)',
      role: 'Senior Data Scientist',
      lines: [
        'Lead end-to-end room night pricing optimisation app; deployed on AWS (S3, EC2, Redshift).',
        'Group quote optimizer via FastAPI; improved materialised revenue by 1.2% QoQ.',
      ],
    },
    {
      period: 'Jul 2024 – Aug 2025',
      company: 'PwC US',
      subtext: '',
      role: 'Senior Data Scientist',
      lines: [
        'RAG chatbot for pharma client; cut query resolution from 24 hrs to 10 minutes.',
        'Lead team of 3 on Match App ML for auditor data reconciliation across US clients.',
      ],
    },
    {
      period: 'Oct 2023 – Jul 2024',
      company: 'Oliver Wyman',
      subtext: '(IMEA & APR)',
      role: 'Data Scientist',
      lines: [
        'PD model for specialised lending (Aviation & Shipping); credit underwriting and EAD/LGD evaluation.',
        'Term Deposit Pricing for SE Asian bank; PySpark data ingestion and ML model for optimal TD rates.',
      ],
    },
    {
      period: 'Nov 2021 – Oct 2023',
      company: 'PwC US Advisory',
      subtext: '(DIAC)',
      role: 'Senior Associate (AI and Emtech)',
      lines: [
        'Insurance fraud detection on 65K claim samples; NLP, SMOTE, anomaly detection.',
        'ESG analytics: classified 25K+ samples with hierarchical classification, boosting accuracy by 20%.',
      ],
    },
    {
      period: 'Aug 2019 – Oct 2020',
      company: 'JSW Group',
      subtext: '',
      role: 'Tech Consultant',
      lines: [
        'Solar plant cost optimisation using LPP model; reduced excess stock by 25%.',
        'LSTM forecasting for predictive maintenance; boosted energy efficiency by 2%.',
      ],
    },
  ]
  return (
    <div className="mt-2 space-y-4">
      <p className="text-green-300">{'--- experience.log ' + '─'.repeat(26)}</p>
      {jobs.map(({ period, company, subtext, role, lines }) => (
        <div key={`${company}-${period}`} className="space-y-0.5">
          <p>
            <span className="text-yellow-400 inline-block" style={{ minWidth: '22ch' }}>
              {period}
            </span>
            <span className="text-green-300 font-bold">{company}</span>
            {subtext && (
              <span className="text-zinc-500"> {subtext}</span>
            )}
          </p>
          <p style={{ paddingLeft: '22ch' }} className="text-zinc-400">
            {role}
          </p>
          {lines.map((line, i) => (
            <p key={i} style={{ paddingLeft: '22ch' }} className="text-green-600">
              {line}
            </p>
          ))}
        </div>
      ))}
    </div>
  )
}

function EducationOutput() {
  const degrees = [
    {
      degree: 'PG Diploma — Business Analytics',
      institution: 'IIM Calcutta / ISI Kolkata / IIT KGP',
      period: 'Oct 2020 – Jun 2022',
      cgpa: '8.40 / 10',
    },
    {
      degree: 'B.Tech — Mechanical Engineering',
      institution: 'IIT Gandhinagar',
      period: 'Jul 2015 – Jul 2019',
      cgpa: '8.07 / 10',
    },
  ]
  return (
    <div className="mt-2 space-y-4">
      <p className="text-green-300">{'--- education.log ' + '─'.repeat(27)}</p>
      {degrees.map(({ degree, institution, period, cgpa }) => (
        <div key={degree} className="space-y-0.5">
          <p>
            <span className="text-yellow-400 inline-block" style={{ minWidth: '22ch' }}>
              {period}
            </span>
            <span className="text-green-300 font-bold">{institution}</span>
          </p>
          <p style={{ paddingLeft: '22ch' }} className="text-zinc-400">
            {degree}
          </p>
          <p style={{ paddingLeft: '22ch' }} className="text-green-600">
            CGPA: {cgpa}
          </p>
        </div>
      ))}
    </div>
  )
}

function NotFoundOutput({ cmd }) {
  return (
    <p className="mt-1 text-red-400">
      command not found: {cmd}. Type &quot;help&quot; for available commands.
    </p>
  )
}

function OutputBlock({ command, onCmd }) {
  switch (command.trim().toLowerCase()) {
    case 'help':                    return <HelpOutput onCmd={onCmd} />
    case 'about':
    case 'cat about_me.md':         return <AboutOutput />
    case 'skills':
    case 'python system_status.py': return <SystemStatusOutput />
    case 'projects':
    case 'run projects_archive':    return <ProjectsOutput />
    case 'exp':
    case 'cat experience.log':      return <ExperienceOutput />
    case 'edu':                     return <EducationOutput />
    default:                        return <NotFoundOutput cmd={command} />
  }
}

// ─── Prompt prefix ────────────────────────────────────────────────────────────

function PromptPrefix({ dir }) {
  return (
    <>
      <span className="text-green-400 shrink-0">guest@portfolio</span>
      <span className="text-white shrink-0">:</span>
      <span className="text-blue-400 shrink-0">{dir}</span>
      <span className="text-white shrink-0">{'$ '}</span>
    </>
  )
}

// ─── Terminal ─────────────────────────────────────────────────────────────────

const SHORTCUTS = [
  ['about',    'about'],
  ['skills',   'skills'],
  ['projects', 'projects'],
  ['exp',      'exp'],
  ['edu',      'edu'],
]

const DIR = '~'

export default function Terminal({ onSwitch, onSwitchToBusiness }) {
  const [history, setHistory] = useState([])
  const [input, setInput]     = useState('')
  const inputRef       = useRef(null)
  const terminalBodyRef = useRef(null)
  const nextId         = useRef(0)

  useEffect(() => {
    const el = terminalBodyRef.current
    if (!el) return
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [history])

  const executeCommand = useCallback((raw) => {
    const cmd = raw.trim()
    if (!cmd) return
    setInput('')
    if (cmd.toLowerCase() === 'clear') {
      setHistory([])
      return
    }
    if (cmd.toLowerCase() === 'switch' || cmd.toLowerCase() === 'exit') {
      onSwitch?.()
      return
    }
    setHistory(prev => [...prev, { id: nextId.current++, command: cmd }])
  }, [onSwitch])

  const handleTagClick = useCallback((cmd) => {
    executeCommand(cmd)
    setTimeout(() => inputRef.current?.focus(), 0)
  }, [executeCommand])

  return (
    <div
      className="min-h-screen bg-black flex flex-col items-center p-4 pt-8 font-mono"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Max-width wrapper shared by nav and terminal */}
      <div className="w-full max-w-6xl">

        {/* Navigation / company links bar */}
        <NavBar />

        {/* Terminal window */}
        <div className="w-full rounded-lg overflow-hidden shadow-2xl border border-zinc-800">

          {/* Title bar */}
          <div className="flex items-center gap-2 bg-zinc-900 px-4 py-3 border-b border-zinc-800 select-none">
            <span className="w-3 h-3 rounded-full bg-red-500" />
            <span className="w-3 h-3 rounded-full bg-yellow-400" />
            <span className="w-3 h-3 rounded-full bg-green-500" />
            <span className="ml-3 text-xs text-zinc-500 tracking-widest">
              ayaz-lakhani — portfolio
            </span>
            <span className="ml-auto text-xs text-green-500 tracking-widest">
              status: online
            </span>
          </div>

          {/* Terminal body */}
          <div
            ref={terminalBodyRef}
            className="terminal-glow bg-black px-8 py-6 text-green-500 text-sm leading-relaxed min-h-[78vh] overflow-y-auto"
          >

            {/* Welcome banner */}
            <p className="text-green-300 font-bold text-base">ayaz@portfolio — terminal v1.0</p>
            <p className="text-zinc-500 mt-1">
              Senior Data Scientist · Pricing &amp; GenAI · 5+ yrs in consulting &amp; AI startups
            </p>

            {/* Shortcut tags */}
            <div className="flex flex-wrap gap-2 mt-4 mb-6">
              {SHORTCUTS.map(([label, cmd]) => (
                <button
                  key={label}
                  onClick={e => { e.stopPropagation(); handleTagClick(cmd) }}
                  className="px-2 py-0.5 border border-green-800 text-green-400 text-xs rounded hover:bg-green-900/30 hover:border-green-500 transition-colors cursor-pointer"
                >
                  [{label}]
                </button>
              ))}
            </div>

            {/* Command history */}
            {history.map(({ id, command }) => (
              <div key={id} className="mb-4">
                <p>
                  <PromptPrefix dir={DIR} />
                  {command}
                </p>
                <OutputBlock command={command} onCmd={handleTagClick} />
              </div>
            ))}

            {/* Active input prompt */}
            <div className="flex items-center mt-2">
              <PromptPrefix dir={DIR} />
              {/* Cursor wrapper — monospace ch units let us place █ exactly after typed text */}
              <div className="relative flex-1">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      executeCommand(input)
                    }
                  }}
                  onClick={e => e.stopPropagation()}
                  className="w-full bg-transparent outline-none border-none text-green-500"
                  style={{ caretColor: 'transparent' }}
                  autoFocus
                  spellCheck={false}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                />
                <span
                  className="terminal-cursor absolute top-0 text-green-400 pointer-events-none select-none"
                  style={{ left: `${input.length}ch` }}
                >
                  █
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-zinc-700 text-xs text-center mt-3 font-mono">
          ayazlakhani24@gmail.com
        </p>
      </div>

      {/* Floating mode-switch button */}
      <button
        onClick={e => { e.stopPropagation(); onSwitchToBusiness?.() }}
        className="fixed bottom-6 right-6 px-5 py-3 bg-zinc-950 border border-slate-700 rounded-2xl shadow-lg font-mono text-sm text-slate-500 hover:text-green-400 hover:border-slate-500 transition-colors cursor-pointer"
      >
        [ Switch to Business Mode ]
      </button>
    </div>
  )
}
