'use client'

// ─── Skill progress bar ───────────────────────────────────────────────────────

function SkillBar({ name, pct, accent }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between items-baseline">
        <span className="text-sm font-semibold text-slate-700">{name}</span>
        <span className="text-xs font-medium text-slate-400 tracking-wide">{pct}%</span>
      </div>
      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${accent}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

// ─── Cards ────────────────────────────────────────────────────────────────────

function HeaderCard() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 flex flex-col justify-between gap-6 lg:col-span-2 hover:-translate-y-1 hover:shadow-md transition-all duration-200">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Ayaz Lakhani</h1>
        <p className="text-lg font-semibold text-slate-600">Senior Data Scientist</p>
        <p className="text-sm text-slate-400 font-medium tracking-wide">
          Pricing&nbsp;&nbsp;·&nbsp;&nbsp;GenAI&nbsp;&nbsp;·&nbsp;&nbsp;MLOps
        </p>
      </div>

      <div className="space-y-1.5 text-sm text-slate-600">
        <p>
          <span className="font-medium text-slate-800">Email&nbsp;</span>
          ayazlakhani24@gmail.com
        </p>
        <p>
          <span className="font-medium text-slate-800">Phone&nbsp;</span>
          +91-75728 51337
        </p>
        <p className="text-slate-500 leading-relaxed pt-1">
          5+ years in consulting and AI startups — pricing, fraud detection, and
          risk modelling. Proven track record building scalable ML pipelines,
          deploying GenAI solutions, and translating data into measurable business impact.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <a
          href="https://linkedin.com/in/ayaz-lakhani-802832168"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-5 py-2 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors"
        >
          LinkedIn&nbsp;&#8599;
        </a>
        <a
          href="mailto:ayazlakhani24@gmail.com"
          className="inline-flex items-center gap-1.5 px-5 py-2 border border-slate-200 text-slate-700 text-sm font-semibold rounded-xl hover:border-slate-400 hover:bg-slate-50 transition-colors"
        >
          Email&nbsp;&#8599;
        </a>
      </div>
    </div>
  )
}

function SkillsCard() {
  const categories = [
    {
      label: 'Languages & Core ML',
      accent: 'bg-violet-500',
      skills: [
        ['Python',          95],
        ['SQL',             90],
        ['Machine Learning', 90],
        ['NLP',             80],
      ],
    },
    {
      label: 'Data & Infra',
      accent: 'bg-blue-500',
      skills: [
        ['PySpark',  80],
        ['FastAPI',  80],
        ['AWS',      70],
        ['Azure',    70],
      ],
    },
    {
      label: 'GenAI & Orchestration',
      accent: 'bg-emerald-500',
      skills: [
        ['LangGraph',     85],
        ['RAG',           85],
        ['Deep Learning', 75],
        ['Neo4j',         70],
      ],
    },
  ]

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 space-y-6 lg:col-span-1 hover:-translate-y-1 hover:shadow-md transition-all duration-200">
      <h2 className="text-lg font-bold text-slate-900">Technical Skills</h2>

      {categories.map(({ label, accent, skills }) => (
        <div key={label} className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">{label}</p>
          {skills.map(([name, pct]) => (
            <SkillBar key={name} name={name} pct={pct} accent={accent} />
          ))}
        </div>
      ))}
    </div>
  )
}

function ExperienceCard() {
  const jobs = [
    {
      period: 'Aug 2025 – Present',
      company: 'Totally Foxed Solutions',
      subtext: 'AI startup',
      role: 'Senior Data Scientist',
      bullets: [
        'Lead end-to-end room night pricing optimisation app; deployed on AWS (S3, EC2, Redshift, RDS).',
        'Group quote optimizer via FastAPI; improved materialised revenue by 1.2% QoQ.',
      ],
    },
    {
      period: 'Jul 2024 – Aug 2025',
      company: 'PwC US',
      subtext: '',
      role: 'Senior Data Scientist',
      bullets: [
        'RAG chatbot for pharma client; cut query resolution from 24 hrs to 10 minutes.',
        'Lead team of 3 on Match App ML for auditor data reconciliation across US clients.',
      ],
    },
    {
      period: 'Oct 2023 – Jul 2024',
      company: 'Oliver Wyman',
      subtext: 'IMEA & APR',
      role: 'Data Scientist',
      bullets: [
        'PD model for specialised lending (Aviation & Shipping); credit underwriting and EAD/LGD evaluation.',
        'Term Deposit Pricing for SE Asian bank; PySpark data ingestion and ML model for optimal TD rates.',
      ],
    },
    {
      period: 'Nov 2021 – Oct 2023',
      company: 'PwC US Advisory',
      subtext: 'DIAC',
      role: 'Senior Associate (AI and Emtech)',
      bullets: [
        'Insurance fraud detection on 65K claim samples; NLP, SMOTE, anomaly detection.',
        'ESG analytics: classified 25K+ samples with hierarchical classification, boosting accuracy by 20%.',
      ],
    },
    {
      period: 'Aug 2019 – Oct 2020',
      company: 'JSW Group',
      subtext: '',
      role: 'Tech Consultant',
      bullets: [
        'Solar plant cost optimisation using LPP model; reduced excess stock by 25%.',
        'LSTM forecasting for predictive maintenance; boosted energy efficiency by 2%.',
      ],
    },
  ]

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 lg:col-span-2 hover:-translate-y-1 hover:shadow-md transition-all duration-200">
      <h2 className="text-lg font-bold text-slate-900 mb-6">Experience</h2>

      <div className="relative space-y-0">
        {/* Vertical timeline line */}
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-slate-100" />

        {jobs.map(({ period, company, subtext, role, bullets }, idx) => (
          <div key={idx} className="relative pl-8 pb-8 last:pb-0">
            {/* Timeline dot */}
            <span className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-blue-500 bg-white" />

            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
              <span className="text-xs font-medium text-slate-400 tabular-nums tracking-wide">{period}</span>
              <span className="font-bold text-slate-900">{company}</span>
              {subtext && (
                <span className="text-xs text-slate-400">/ {subtext}</span>
              )}
            </div>

            <p className="text-sm text-blue-600 font-semibold mt-0.5">{role}</p>

            <ul className="mt-2 space-y-1">
              {bullets.map((b, i) => (
                <li key={i} className="text-sm text-slate-500 leading-relaxed flex gap-2">
                  <span className="text-slate-300 shrink-0 mt-0.5">&#8250;</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Strategic AI Engineering card ───────────────────────────────────────────

function AestheticCard() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 space-y-7 lg:col-span-1 flex flex-col hover:-translate-y-1 hover:shadow-md transition-all duration-200">
      <div>
        <h2 className="text-lg font-bold text-slate-900">Strategic AI Engineering</h2>
        <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
          Design craft applied to data products &amp; technical portfolios
        </p>
      </div>

      {/* LLM Architecture & Deployment — Expert */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-semibold text-slate-700">LLM Architecture &amp; Deployment</span>
          <span className="shrink-0 inline-flex items-center px-2.5 py-0.5 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-full border border-indigo-200 uppercase tracking-wider">
            Expert
          </span>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          RAG &amp; Agentic workflows applied to core enterprise products
        </p>
        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full w-full bg-indigo-500 rounded-full" />
        </div>
      </div>

      {/* Impeccable Execution — 95% */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-semibold text-slate-700">Impeccable Execution</span>
          <span className="text-xs font-bold text-slate-500">95%</span>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          Pixel-perfect responsiveness · robust state changes · clean codebase hygiene
        </p>
        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-400 rounded-full" style={{ width: '95%' }} />
        </div>
      </div>

      {/* View AI Solutions button */}
      <div className="flex justify-center pt-1 mt-auto">
        <button className="px-5 py-2 border border-indigo-400 text-indigo-600 text-xs font-bold rounded-full uppercase tracking-widest hover:bg-indigo-50 transition-colors cursor-pointer">
          View AI Solutions
        </button>
      </div>
    </div>
  )
}

// ─── Bento Grid root ──────────────────────────────────────────────────────────

export default function BentoGrid({ onSwitch }) {
  return (
    <div className="min-h-screen flex-1" style={{ background: '#f8fafc' }}>
      <div className="max-w-6xl mx-auto px-4 py-10">

        {/* Page heading */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            Portfolio
          </p>
        </div>

        {/* Bento grid — row 1: Header (2col) + Skills (1col) | row 2: Aesthetic (1col) + Experience (2col) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <HeaderCard />
          <SkillsCard />
          <AestheticCard />
          <ExperienceCard />
        </div>

        <p className="text-center text-slate-300 text-xs mt-8">
          ayazlakhani24@gmail.com
        </p>
      </div>

      {/* Floating mode-switch button */}
      <button
        onClick={onSwitch}
        className="fixed bottom-6 right-6 flex items-center gap-2 px-5 py-3 bg-slate-900 text-white text-sm font-semibold rounded-2xl shadow-lg hover:bg-slate-700 transition-colors cursor-pointer"
      >
        <span className="font-mono text-green-400 text-base leading-none">&#62;_</span>
        Switch to Dev Mode
      </button>
    </div>
  )
}
