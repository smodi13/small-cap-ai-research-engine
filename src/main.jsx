import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Download, BarChart3, Search, Cpu, FileSpreadsheet, ArrowUpRight, CheckCircle2, Database, LineChart, ClipboardCheck, Bot, Send, Sparkles, ShieldCheck, GitBranch, Activity, Layers3, Building2, TrendingUp, Menu, X } from 'lucide-react'
import './styles.css'

const filledWorkbookHref = '/Small-Cap-Growth-AI-Research-Engine-Filled.xlsx'
const starterWorkbookHref = '/Small-Cap-Growth-AI-Research-Engine-Starter.xlsx'

const companies = [
  { rank: 1, ticker: 'AAOI', name: 'Applied Optoelectronics', theme: 'AI data center optics', score: '87', signal: 'Growth + AI exposure', note: 'Direct exposure to 800G optical transceivers, with execution and profitability as the main underwriting questions.' },
  { rank: 2, ticker: 'ACMR', name: 'ACM Research', theme: 'Semicap wafer cleaning', score: '82', signal: 'Quality + balance sheet', note: 'Advanced packaging and fab demand create a strong AI infrastructure adjacency with a net cash profile.' },
  { rank: 3, ticker: 'MOD', name: 'Modine Manufacturing', theme: 'Liquid cooling', score: '79', signal: 'Thermal bottleneck', note: 'Data center cooling demand creates a clear small-cap growth lens tied to AI power density.' },
  { rank: 4, ticker: 'AEIS', name: 'Advanced Energy', theme: 'Precision power', score: '76', signal: 'Margin recovery', note: 'Power conversion exposure and margin improvement make it a useful infrastructure screen candidate.' },
  { rank: 5, ticker: 'IESC', name: 'IES Holdings', theme: 'Electrical services', score: '73', signal: 'Backlog support', note: 'Backlog and data center commentary support continued demand from high-tech infrastructure.' },
  { rank: 6, ticker: 'ACLS', name: 'Axcelis Technologies', theme: 'Ion implantation', score: '69', signal: 'Cycle recovery', note: 'Cyclical recovery candidate with solid gross margins, but recent growth is less compelling.' },
  { rank: 7, ticker: 'POWL', name: 'Powell Industries', theme: 'Power distribution', score: '66', signal: 'Grid capacity', note: 'Strong earnings and power infrastructure exposure, with valuation discipline important after the rerating.' },
]

const workflow = [
  ['01', 'Define the universe', 'Build a focused AI infrastructure universe across optics, cooling, power, semicap equipment, and electrical services.'],
  ['02', 'Pull public financials', 'Populate a model using filings, company releases, IR pages, market data, and a source tracker.'],
  ['03', 'Score the opportunity', 'Rank names by growth, quality, operating leverage, AI exposure, valuation, balance sheet, and undercoverage.'],
  ['04', 'Convert to diligence', 'Turn the top screen result into a memo, management questions, scenario analysis, and risk review.'],
]

const presets = [
  'Summarize this project for a small-cap growth portfolio manager in 5 bullets.',
  'Which screened company appears most interesting and what are the biggest risks?',
  'Generate 8 diligence questions an analyst should ask AAOI management.',
  'Explain how the scoring model supports idea generation, not just stock ranking.',
]

function fallbackAnswer(question) {
  if (question.toLowerCase().includes('diligence')) {
    return 'Offline preview: The key diligence areas are customer concentration, 800G demand durability, gross margin sustainability, manufacturing execution, inventory risk, competitive pricing pressure, capex needs, and whether AI data center demand converts into profitable free cash flow. Deploy on Vercel with the NVIDIA_API_KEY environment variable to enable live AI responses.'
  }
  if (question.toLowerCase().includes('risk')) {
    return 'Offline preview: The biggest risks are execution, cyclicality, valuation discipline, and the difference between AI exposure and actual earnings conversion. The model rewards growth and AI relevance, but it also checks balance sheet, profitability, and valuation so the screen does not simply chase theme exposure.'
  }
  return 'Offline preview: This project combines a public-market small-cap AI infrastructure thesis, a formula-driven Excel screener, a ranked company universe, and a repeatable research workflow. Deploy on Vercel with the NVIDIA_API_KEY environment variable to turn this into a live AI analyst assistant.'
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return <div className="scrollProgress" style={{ width: `${progress}%` }} />
}

function Nav() {
  const [open, setOpen] = useState(false)
  const items = [
    ['Thesis', '#thesis'],
    ['Screener', '#screener'],
    ['AI Analyst', '#ai-analyst'],
    ['Workbook', '#workbook'],
    ['Methodology', '#methodology'],
  ]
  return (
    <nav className="nav">
      <a className="brand" href="#top"><span>SCG</span> AI Infrastructure</a>
      <button className="menuButton" onClick={() => setOpen(!open)}>{open ? <X size={20}/> : <Menu size={20}/>}</button>
      <div className={`navLinks ${open ? 'open' : ''}`}>
        {items.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </div>
    </nav>
  )
}

function TickerTape() {
  const factors = ['Revenue growth 25%', 'Quality 20%', 'Operating leverage 15%', 'AI exposure 15%', 'Valuation 10%', 'Balance sheet 10%', 'Undercoverage 5%']
  return (
    <div className="ticker" aria-label="Moving factor ticker">
      <div className="tickerTrack">
        {[...factors, ...factors].map((item, index) => <span key={`${item}-${index}`}>{item}</span>)}
      </div>
    </div>
  )
}

function HeroVisual() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  function onMove(event) {
    const rect = event.currentTarget.getBoundingClientRect()
    setPos({ x: ((event.clientX - rect.left) / rect.width - 0.5) * 2, y: ((event.clientY - rect.top) / rect.height - 0.5) * 2 })
  }
  return (
    <div className="heroVisual" onMouseMove={onMove} style={{ '--mx': pos.x, '--my': pos.y }}>
      <div className="orb orbOne" />
      <div className="orb orbTwo" />
      <div className="scoreCard floatingCard">
        <span>Composite score</span>
        <strong>87</strong>
        <small>AAOI ranked #1 by growth, AI exposure, and discovery factor</small>
        <div className="scoreBar"><i /></div>
      </div>
      <div className="miniTerminal floatingCard two">
        <span>screen.universe()</span>
        <strong>7 companies</strong>
        <small>Optics, cooling, power, semicap, electrical services</small>
      </div>
      <div className="heroGridLines" />
    </div>
  )
}

function AiAnalyst() {
  const [question, setQuestion] = useState(presets[0])
  const [answer, setAnswer] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function askAnalyst(nextQuestion = question) {
    const cleanQuestion = nextQuestion.trim()
    if (!cleanQuestion) return
    setQuestion(cleanQuestion)
    setLoading(true)
    setError('')
    setAnswer('')
    try {
      const response = await fetch('/api/analyst', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: cleanQuestion }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'AI request failed')
      setAnswer(data.answer)
    } catch (err) {
      setError('Live AI is not connected in this local environment, so this is showing a preview response. It will connect after Vercel deployment with NVIDIA_API_KEY set.')
      setAnswer(fallbackAnswer(cleanQuestion))
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="aiPanel reveal" id="ai-analyst">
      <div className="sectionKicker"><Sparkles size={15}/> Live Research Assistant</div>
      <div className="splitHeader">
        <div>
          <h2>Ask the AI analyst</h2>
          <p>A reviewer can pressure-test the thesis, generate diligence questions, or understand how the screener becomes a repeatable research workflow.</p>
        </div>
        <div className="secureNote"><ShieldCheck size={17}/> API key stays server-side on Vercel</div>
      </div>

      <div className="presetGrid">
        {presets.map((preset) => (
          <button key={preset} onClick={() => askAnalyst(preset)}>{preset}</button>
        ))}
      </div>

      <div className="askBox">
        <textarea value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask a portfolio-manager style question about the project..." />
        <button onClick={() => askAnalyst()} disabled={loading}>{loading ? 'Thinking' : <><Send size={16}/> Ask</>}</button>
      </div>

      {(answer || loading) && (
        <div className="answerBox">
          <div className="answerTitle"><Bot size={18}/> Analyst Response</div>
          {loading ? <p>Generating response...</p> : <p>{answer}</p>}
          {error && <div className="errorNote">{error}</div>}
        </div>
      )}
    </section>
  )
}

function App() {
  const best = useMemo(() => companies[0], [])
  return (
    <main id="top">
      <ScrollProgress />
      <Nav />

      <section className="hero" id="thesis">
        <div className="heroCopy reveal">
          <div className="sectionKicker">Small-Cap Growth Equity Research Project</div>
          <h1><span>AI Infrastructure</span><br/>Research Engine</h1>
          <p>A completed public-market screening and research workflow for identifying undercovered companies exposed to data center power, cooling, optics, semiconductor equipment, and infrastructure bottlenecks.</p>
          <div className="heroActions">
            <a className="primary" href={filledWorkbookHref} download><Download size={18}/> Completed Excel Model</a>
            <a className="secondary" href={starterWorkbookHref} download><FileSpreadsheet size={18}/> Starter Model</a>
            <a className="secondary" href="#ai-analyst"><Bot size={17}/> Ask AI Analyst</a>
          </div>
        </div>
        <HeroVisual />
      </section>

      <TickerTape />

      <section className="metricStrip reveal">
        <div><span>Universe</span><strong>7</strong><small>public companies</small></div>
        <div><span>Top rank</span><strong>{best.ticker}</strong><small>{best.theme}</small></div>
        <div><span>Framework</span><strong>7</strong><small>weighted factors</small></div>
        <div><span>Output</span><strong>2</strong><small>downloadable workbooks</small></div>
      </section>

      <section className="grid three reveal">
        <div className="card lift"><Search className="icon"/><h3>Idea generation</h3><p>Curated universe focused on second-order AI beneficiaries rather than obvious mega-cap AI winners.</p></div>
        <div className="card lift"><Database className="icon"/><h3>Public data inputs</h3><p>Inputs are structured from filings, company releases, IR pages, market data, and source URLs.</p></div>
        <div className="card lift"><Cpu className="icon"/><h3>AI workflow design</h3><p>The AI analyst lets a reviewer summarize, stress test, and extend the investment process interactively.</p></div>
      </section>

      <AiAnalyst />

      <section id="methodology" className="panel reveal">
        <div>
          <div className="sectionKicker"><Layers3 size={15}/> Investment Theme</div>
          <h2>Why AI infrastructure?</h2>
          <p>The hypothesis is that AI demand creates bottlenecks outside the model layer. Small and mid-cap public companies can benefit through optics, liquid cooling, precision power, semiconductor equipment, electrical systems, and infrastructure services.</p>
        </div>
        <div className="scoreBox">
          <h3>Score weights</h3>
          {[
            ['Revenue Growth', '25%'],
            ['Quality', '20%'],
            ['Operating Leverage', '15%'],
            ['AI Exposure', '15%'],
            ['Valuation', '10%'],
            ['Balance Sheet', '10%'],
            ['Undercoverage', '5%'],
          ].map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}
        </div>
      </section>

      <section id="screener" className="reveal">
        <div className="splitHeader">
          <div><div className="sectionKicker"><Activity size={15}/> Completed Screener</div><h2>Ranked company universe</h2></div>
          <a className="textLink" href={filledWorkbookHref} download><FileSpreadsheet size={16}/> Download completed model</a>
        </div>
        <div className="companyGrid">
          {companies.map((company) => (
            <article className="companyCard lift" key={company.ticker}>
              <div className="companyTop"><span>#{company.rank}</span><strong>{company.ticker}</strong><em>{company.score}</em></div>
              <h3>{company.name}</h3>
              <p className="theme">{company.theme}</p>
              <p>{company.note}</p>
              <div className="signal"><TrendingUp size={15}/>{company.signal}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="workbookPanel reveal" id="workbook">
        <div>
          <div className="sectionKicker"><FileSpreadsheet size={15}/> Downloadable Work Product</div>
          <h2>Website as front door. Excel as proof of work.</h2>
          <p>The website frames the thesis and research workflow. The completed Excel model is the analytical work sample with data inputs, scoring logic, source tracker, and the AAOI deep dive.</p>
          <div className="downloadStack">
            <a className="primary" href={filledWorkbookHref} download><Download size={18}/> Completed Model</a>
            <a className="secondary onLight" href={starterWorkbookHref} download><Download size={18}/> Starter Model</a>
          </div>
        </div>
        <ul className="checks">
          <li><CheckCircle2 size={18}/> Formula-driven ranking and final score</li>
          <li><CheckCircle2 size={18}/> Public-source financial inputs</li>
          <li><CheckCircle2 size={18}/> AAOI deep-dive tab</li>
          <li><CheckCircle2 size={18}/> Source tracker and workflow map</li>
        </ul>
      </section>

      <section className="grid three reveal">
        <div className="card"><BarChart3 className="icon"/><h3>What the Excel does</h3><p>It is the analytical work: public data, financial model, scoring logic, valuation framework, and source-backed screen.</p></div>
        <div className="card"><Building2 className="icon"/><h3>What the website does</h3><p>It is the presentation layer: it summarizes the thesis, explains the process, and gives one-click access to the workbook.</p></div>
        <div className="card"><ClipboardCheck className="icon"/><h3>How they connect</h3><p>Together, they show investment judgment, modeling ability, and a tool-building mindset for a small-cap growth process.</p></div>
      </section>

      <section className="workflowSection reveal">
        <div className="sectionKicker"><GitBranch size={15}/> Research Workflow</div>
        <h2>Repeatable process</h2>
        <div className="workflow">
          {workflow.map(([num, title, desc]) => <div className="step lift" key={num}><div className="num">{num}</div><h3>{title}</h3><p>{desc}</p></div>)}
        </div>
      </section>

      <footer>
        <span>Built as a role-specific small-cap growth equity research work sample.</span>
        <a href={filledWorkbookHref} download>Download model <ArrowUpRight size={16}/></a>
      </footer>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
