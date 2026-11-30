import { useState, useEffect } from 'react'
import './App.css'

const modules = [
  { id: 'academy', icon: '◈', title: 'PMP Academy', desc: 'Principles, domains and methodologies' },
  { id: 'exam', icon: '◎', title: 'Exam Simulator', desc: 'Situational questions and practice' },
  { id: 'english', icon: 'Aa', title: 'Business English', desc: 'Professional communication' },
  { id: 'vocabulary', icon: '≡', title: 'PM Vocabulary', desc: 'Terminology and flashcards' },
  { id: 'cases', icon: '▥', title: 'Industrial Cases', desc: 'EPC · LNG · Construction' },
  { id: 'tools', icon: '⊞', title: 'PM Tools', desc: 'Calculations and project controls' },
  { id: 'notes', icon: '✎', title: 'My Notes', desc: 'Personal knowledge base' },
  { id: 'progress', icon: '▤', title: 'Analytics', desc: 'Your learning performance' },
]

const lessons = [
  {
    title: 'Project Life Cycle',
    en: 'A project life cycle is the series of phases that a project passes through from its start to its completion.',
    ru: 'Жизненный цикл проекта — последовательность фаз от начала до завершения проекта.'
  },
  {
    title: 'Stakeholder Management',
    en: 'Identify stakeholders, understand their expectations and develop appropriate engagement strategies.',
    ru: 'Определяйте заинтересованные стороны, их ожидания и стратегии взаимодействия.'
  },
  {
    title: 'Risk Management',
    en: 'Identify, analyze and respond to uncertainty that may affect project objectives.',
    ru: 'Выявляйте, анализируйте и обрабатывайте неопределённость, влияющую на цели проекта.'
  },
  {
    title: 'Change Control',
    en: 'Evaluate the impact of proposed changes before approving and implementing them.',
    ru: 'Оценивайте влияние предлагаемых изменений до их утверждения и реализации.'
  },
  {
    title: 'Critical Path Method',
    en: 'The critical path determines the shortest possible project duration for a given schedule network.',
    ru: 'Критический путь определяет минимальную продолжительность проекта при заданной сетевой модели.'
  },
  {
    title: 'Agile and Hybrid Approaches',
    en: 'Select and tailor the delivery approach according to uncertainty, requirements and project context.',
    ru: 'Выбирайте и адаптируйте подход к реализации с учётом неопределённости и контекста проекта.'
  }
]

const terms = [
  ['Baseline', 'Базовый план'],
  ['Deliverable', 'Результат работ'],
  ['Milestone', 'Контрольная точка'],
  ['Critical Path', 'Критический путь'],
  ['Stakeholder', 'Заинтересованная сторона'],
  ['Scope Creep', 'Неконтролируемое расширение объёма'],
  ['Risk Mitigation', 'Снижение риска'],
  ['Interface Management', 'Управление интерфейсами'],
  ['Work Breakdown Structure', 'Иерархическая структура работ'],
  ['Earned Value', 'Освоенный объём'],
  ['Change Request', 'Запрос на изменение'],
  ['Lessons Learned', 'Извлечённые уроки'],
  ['Contingency Reserve', 'Резерв на известные риски'],
  ['Schedule Variance', 'Отклонение по срокам'],
  ['Commissioning', 'Пусконаладочные работы']
]

const phrases = [
  ['We need to align our deliverables with the project objectives.', 'Нам необходимо согласовать результаты работ с целями проекта.'],
  ['Could you clarify the scope of responsibility?', 'Не могли бы вы уточнить границы ответственности?'],
  ['This issue may affect the critical path.', 'Эта проблема может повлиять на критический путь.'],
  ['We need to assess the impact on the project baseline.', 'Нам необходимо оценить влияние на базовый план проекта.'],
  ['Let us agree on the next steps and action owners.', 'Давайте согласуем дальнейшие действия и ответственных.'],
  ['The contractor is falling behind schedule.', 'Подрядчик отстаёт от графика.']
]

const questions = [
  {
    q: 'A stakeholder requests a change to an approved scope baseline. What should the project manager do first?',
    options: ['Implement the change immediately', 'Assess the impact and follow change control', 'Reject all changes', 'Update the budget without approval'],
    answer: 1,
    explanation: 'Assess the impact on scope, schedule, cost and risk before approval.'
  },
  {
    q: 'Two contractors disagree about their interface responsibilities. What should the project manager do?',
    options: ['Ignore the disagreement', 'Stop the entire project', 'Facilitate clarification of responsibilities', 'Assign both contractors the same scope'],
    answer: 2,
    explanation: 'Clarify ownership and facilitate a collaborative resolution.'
  },
  {
    q: 'A project has an SPI of 0.80. What does this indicate?',
    options: ['Ahead of schedule', 'Under budget', 'Exactly on schedule', 'Behind schedule in earned value terms'],
    answer: 3,
    explanation: 'SPI = EV / PV. A value below 1 indicates unfavorable schedule performance.'
  },
  {
    q: 'A new risk has been identified. What should the project manager do?',
    options: ['Record and assess the risk', 'Immediately close the project', 'Ignore it until it occurs', 'Remove the risk register'],
    answer: 0,
    explanation: 'Document and analyze the risk, then determine an appropriate response.'
  }
]

function useStored<T,>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved ? JSON.parse(saved) as T : initial
    } catch { return initial }
  })
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])
  return [value, setValue] as const
}

function App() {
  const [page, setPage] = useState('dashboard')
  const [theme, setTheme] = useStored('pmp-theme', 'auto')
  const [russian, setRussian] = useStored('pmp-ru', true)
  const [completed, setCompleted] = useStored<number[]>('pmp-lessons', [])
  const [known, setKnown] = useStored<number[]>('pmp-terms', [])
  const [stats, setStats] = useStored('pmp-stats', { total: 0, correct: 0 })
  const [notes, setNotes] = useStored('pmp-notes', '')
  const [question, setQuestion] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [search, setSearch] = useState('')
  const [revealed, setRevealed] = useState<number[]>([])
  const [pv, setPv] = useState('100000')
  const [ev, setEv] = useState('80000')
  const [ac, setAc] = useState('90000')

  const toggle = (list: number[], n: number) =>
    list.includes(n) ? list.filter(x => x !== n) : [...list, n]

  const navigate = (id: string) => {
    setPage(id)
    window.scrollTo(0, 0)
  }

  const current = questions[question]

  function answer(i: number) {
    if (selected !== null) return
    setSelected(i)
    setStats(s => ({
      total: s.total + 1,
      correct: s.correct + Number(i === current.answer)
    }))
  }

  const accuracy = stats.total
    ? Math.round(stats.correct / stats.total * 100) : 0

  const lessonProgress = Math.round(completed.length / lessons.length * 100)

  const ratio = (a: number, b: number) =>
    b > 0 && Number.isFinite(a / b) ? (a / b).toFixed(2) : '—'

  return (
    <div className="app" data-theme={theme}>
      <aside className="sidebar">
        <div className="brand" onClick={() => navigate('dashboard')}>
          <div className="brand-mark">P</div>
          <div><strong>PANTHEON<span> PMP</span></strong>
          <small>PROJECT MANAGEMENT</small></div>
        </div>
        <div className="nav-label">CONTROL CENTER</div>
        <button className={page === 'dashboard' ? 'nav active' : 'nav'}
          onClick={() => navigate('dashboard')}>▦ Dashboard</button>
        <div className="nav-label">LEARNING MODULES</div>
        {modules.map(m => (
          <button key={m.id} className={page === m.id ? 'nav active' : 'nav'}
            onClick={() => navigate(m.id)}>
            <span>{m.icon}</span> {m.title}
          </button>
        ))}
        <div className="sidebar-footer">
          <span className="status-dot" /> LOCAL STORAGE
          <small>ENGINEERING SERIES · V1.0</small>
        </div>
      </aside>

      <main>
        <header className="topbar">
          <div className="breadcrumb">PANTHEON / {page.toUpperCase()}</div>
          <div className="header-controls">
            <button onClick={() => setRussian(!russian)}>{russian ? 'EN + RU' : 'EN'}</button>
            <button onClick={() => setTheme(theme === 'auto' ? 'dark' : theme === 'dark' ? 'light' : 'auto')}>
              {theme.toUpperCase()}
            </button>
          </div>
        </header>

        {page === 'dashboard' && <>
          <section className="hero">
            <div className="eyebrow">01 / PROFESSIONAL DEVELOPMENT</div>
            <h1>Think strategically.<br/><em>Execute precisely.</em></h1>
            <p>Project Management · PMP Certification · Business English</p>
            <button className="primary" onClick={() => navigate('academy')}>START TRAINING →</button>
            <div className="hero-number">01</div>
          </section>
          <div className="metrics">
            {[
              ['LESSON PROGRESS', lessonProgress + '%'],
              ['QUESTIONS ANSWERED', stats.total],
              ['EXAM ACCURACY', accuracy + '%'],
              ['TERMS MASTERED', known.length]
            ].map(([label, value]) => (
              <div className="metric" key={label}><small>{label}</small><strong>{value}</strong></div>
            ))}
          </div>
          <h2 className="section-title">02 / TRAINING MODULES</h2>
          <div className="module-grid">
            {modules.map((m, i) => (
              <button className="module" key={m.id} onClick={() => navigate(m.id)}>
                <div className="module-top"><span>{m.icon}</span><small>0{i + 1}</small></div>
                <h3>{m.title}</h3><p>{m.desc}</p><div className="arrow">→</div>
              </button>
            ))}
          </div>
          <h2 className="section-title">03 / PROFESSIONAL ENGLISH</h2>
          <article className="panel">
            <div className="eyebrow">EXPRESSION OF THE DAY</div>
            <h3>{phrases[0][0]}</h3>
            {russian && <p>{phrases[0][1]}</p>}
          </article>
        </>}

        {page === 'academy' && <>
          <h1>PMP Academy</h1>
          <p className="muted">Foundation modules · {completed.length}/{lessons.length} completed</p>
          {lessons.map((l, i) => (
            <article className="panel" key={l.title}>
              <div className="eyebrow">MODULE 0{i + 1}</div>
              <h2>{l.title}</h2><p>{l.en}</p>
              {russian && <p className="translation">{l.ru}</p>}
              <button className={completed.includes(i) ? 'done' : 'primary'}
                onClick={() => setCompleted(toggle(completed, i))}>
                {completed.includes(i) ? '✓ COMPLETED' : 'MARK COMPLETE'}
              </button>
            </article>
          ))}
        </>}

        {page === 'exam' && <>
          <h1>Exam Simulator</h1>
          <article className="panel">
            <div className="eyebrow">QUESTION {question + 1} / {questions.length}</div>
            <h2>{current.q}</h2>
            {current.options.map((o, i) => (
              <button key={i} disabled={selected !== null}
                className={'option ' + (selected !== null && i === current.answer ? 'correct' : selected === i ? 'wrong' : '')}
                onClick={() => answer(i)}>
                {String.fromCharCode(65 + i)}. {o}
              </button>
            ))}
            {selected !== null && <>
              <h3>{selected === current.answer ? '✓ Correct' : 'Incorrect'}</h3>
              <p>{current.explanation}</p>
              <button className="primary" onClick={() => {
                setQuestion((question + 1) % questions.length)
                setSelected(null)
              }}>NEXT QUESTION →</button>
            </>}
          </article>
          <p className="muted">Original practice questions · Not official PMI exam questions.</p>
        </>}

        {page === 'english' && <>
          <h1>Business English</h1>
          {phrases.map(([en, ru], i) => (
            <article className="panel" key={en}>
              <div className="eyebrow">EXPRESSION 0{i + 1}</div>
              <h2>{en}</h2>
              {russian && <p className="translation">{ru}</p>}
              <button onClick={() => {
                const speech = new SpeechSynthesisUtterance(en)
                speech.lang = 'en-US'
                speech.rate = 0.85
                window.speechSynthesis.speak(speech)
              }}>▶ LISTEN</button>
            </article>
          ))}
        </>}

        {page === 'vocabulary' && <>
          <h1>PM Vocabulary</h1>
          <input className="search" placeholder="Search terminology..." value={search}
            onChange={e => setSearch(e.target.value)} />
          {terms.map(([en, ru], i) => (
            (en + ru).toLowerCase().includes(search.toLowerCase()) &&
            <article className="panel term" key={en}>
              <div><h3>{en}</h3>
                {revealed.includes(i) && <p className="translation">{ru}</p>}
              </div>
              <div className="term-actions">
                <button onClick={() => setRevealed(toggle(revealed, i))}>TRANSLATION</button>
                <button className={known.includes(i) ? 'done' : ''}
                  onClick={() => setKnown(toggle(known, i))}>
                  {known.includes(i) ? '✓ KNOWN' : 'LEARN'}
                </button>
              </div>
            </article>
          ))}
        </>}

        {page === 'cases' && <>
          <h1>Industrial Cases</h1>
          <article className="panel">
            <div className="eyebrow">EPC / INTERFACE MANAGEMENT</div>
            <h2>Conflicting Construction Activities</h2>
            <p>Two contractors require access to the same workfront during the same period. Their activities create a potential SIMOPS conflict.</p>
            <h3>Recommended approach</h3>
            <ol>
              <li>Identify interface boundaries and responsible parties.</li>
              <li>Assess safety and schedule impacts.</li>
              <li>Coordinate a joint execution sequence.</li>
              <li>Document decisions and monitor implementation.</li>
            </ol>
            {russian && <p className="translation">Кейс: конфликт совмещённых работ двух подрядчиков на одной рабочей площадке.</p>}
          </article>
        </>}

        {page === 'tools' && <>
          <h1>Project Controls Tools</h1>
          <article className="panel">
            <div className="eyebrow">EARNED VALUE MANAGEMENT</div>
            <h2>EVM Calculator</h2>
            <div className="input-grid">
              <label>Planned Value (PV)<input type="number" min="0" value={pv} onChange={e => setPv(e.target.value)}/></label>
              <label>Earned Value (EV)<input type="number" min="0" value={ev} onChange={e => setEv(e.target.value)}/></label>
              <label>Actual Cost (AC)<input type="number" min="0" value={ac} onChange={e => setAc(e.target.value)}/></label>
            </div>
            <div className="metrics">
              <div className="metric"><small>CPI = EV / AC</small><strong>{ratio(+ev, +ac)}</strong></div>
              <div className="metric"><small>SPI = EV / PV</small><strong>{ratio(+ev, +pv)}</strong></div>
              <div className="metric"><small>CV = EV − AC</small><strong>{(+ev - +ac).toLocaleString()}</strong></div>
              <div className="metric"><small>SV = EV − PV</small><strong>{(+ev - +pv).toLocaleString()}</strong></div>
            </div>
          </article>
        </>}

        {page === 'notes' && <>
          <h1>My Notes</h1>
          <article className="panel">
            <textarea value={notes} onChange={e => setNotes(e.target.value)}
              placeholder="Write your project management notes..." rows={18}/>
            <p className="muted">Automatically saved on this device.</p>
          </article>
        </>}

        {page === 'progress' && <>
          <h1>Learning Analytics</h1>
          <div className="metrics">
            <div className="metric"><small>LESSONS COMPLETED</small><strong>{completed.length}/{lessons.length}</strong></div>
            <div className="metric"><small>QUESTIONS ANSWERED</small><strong>{stats.total}</strong></div>
            <div className="metric"><small>CORRECT ANSWERS</small><strong>{stats.correct}</strong></div>
            <div className="metric"><small>ACCURACY</small><strong>{accuracy}%</strong></div>
          </div>
          <article className="panel">
            <h3>Lesson completion</h3>
            <progress value={completed.length} max={lessons.length}/>
            <h3>Vocabulary mastery</h3>
            <progress value={known.length} max={terms.length}/>
            <p>{known.length} / {terms.length} terms</p>
          </article>
        </>}

        <footer>PANTHEON © 2026 · PROJECT MANAGEMENT ACADEMY · V1.0</footer>
      </main>
    </div>
  )
}

export default App
