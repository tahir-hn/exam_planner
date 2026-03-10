import { useState, useEffect } from 'react'
import { useQuestions } from './hooks/useQuestions'
import { FilterBar } from './components/FilterBar'
import { LeftDock } from './components/LeftDock'
import { ProgressBar } from './components/ProgressBar'
import { QuestionCard } from './components/QuestionCard'
import { MockExamPage } from './components/MockExamPage'

const FILTER_TABS = [
  ['all', 'All'],
  ['pending', 'Pending'],
  ['done', 'Categorized'],
]

const NAV_TABS = [
  ['categorizer', 'Question Categorizer'],
  ['mockexams', 'Mock Exams']
]

function ScrollButtons() {
    const [show, setShow] = useState(false)
    useEffect(() => {
        const handler = () => setShow(window.scrollY > 200)
        window.addEventListener('scroll', handler, { passive: true })
        return () => window.removeEventListener('scroll', handler)
    }, [])
    return show ? (
        <div style={{ position: 'fixed', bottom: 32, right: 28, display: 'flex', flexDirection: 'column', gap: 8, zIndex: 200 }}>
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} title="Go to top" style={btnStyle}>↑</button>
            <button onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })} title="Go to bottom" style={btnStyle}>↓</button>
        </div>
    ) : null
}

const btnStyle = {
    width: 40, height: 40, borderRadius: 10,
    border: '1.5px solid #e0e0e0', background: '#fff', color: '#555',
    fontSize: 18, cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    transition: 'all 0.15s', display: 'flex', alignItems: 'center', justifyContent: 'center',
}

function TopNav({ page, onNavigate }) {
  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0,
      height: 52, background: '#fff',
      borderBottom: '1px solid #ebebeb',
      display: 'flex', alignItems: 'center',
      padding: '0 24px', gap: 4, zIndex: 300,
      boxShadow: '0 1px 6px rgba(0,0,0,0.04)',
    }}>
      <span style={{
        fontSize: 13, fontWeight: 700, color: '#bbb',
        letterSpacing: '0.08em', textTransform: 'uppercase',
        marginRight: 16, fontFamily: "'DM Sans', sans-serif",
      }}>
        Exam Tools
      </span>
      {NAV_TABS.map(([id, label]) => (
        <button key={id} onClick={() => onNavigate(id)} style={{
          height: 34, padding: '0 16px', borderRadius: 8,
          border: 'none',
          background: page === id ? '#111' : 'transparent',
          color: page === id ? '#fff' : '#888',
          fontSize: 13, fontWeight: 600,
          fontFamily: "'DM Sans', sans-serif",
          cursor: 'pointer', transition: 'all 0.15s',
        }}>
          {label}
        </button>
      ))}
    </div>
  )
}

export default function App() {
  const { questions, loading, hasFetched, fetchQuestions, setCategory } = useQuestions()
  const [page, setPage] = useState('categorizer')
  const [filter, setFilter] = useState('all')
  const [activeId, setActiveId] = useState(null)

  const filtered = questions.filter((q) => {
    if (filter === 'done') return q.category !== null
    if (filter === 'pending') return q.category === null
    return true
  })

  const scrollToQuestion = (id) => {
    setActiveId(id)
    const el = document.getElementById(`question-${id}`)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  useEffect(() => {
    const handler = () => {
      for (const q of questions) {
        const el = document.getElementById(`question-${q.id}`)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= 100 && rect.bottom > 100) { setActiveId(q.id); break }
      }
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [questions])

  const hasDock = page === 'categorizer' && questions.length > 0

  return (
    <>
      <TopNav page={page} onNavigate={setPage} />

      {hasDock && (
        <LeftDock questions={questions} activeId={activeId} onSelect={scrollToQuestion} />
      )}

      <div style={{
        marginTop: 52,
        marginLeft: hasDock ? 64 : 0,
        transition: 'margin-left 0.2s',
      }}>
        {/* ── Mock Exams page ── */}
        {page === 'mockexams' && <MockExamPage />}

        {/* ── Categorizer page ── */}
        {page === 'categorizer' && (
          <div style={{ padding: '40px 36px 100px', maxWidth: 860 }}>
            <div style={{ marginBottom: 28 }}>
              <h1 style={{ fontSize: 26, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", letterSpacing: '-0.02em', color: '#111', marginBottom: 4 }}>
                Exam Question Categorizer
              </h1>
              <p style={{ fontSize: 14, color: '#999' }}>
                Select an exam and question type, then assign categories (1–10)
              </p>
            </div>

            <FilterBar onFetch={fetchQuestions} loading={loading} />

            {loading && (
              <div style={{ textAlign: 'center', padding: '60px 0', color: '#bbb', fontSize: 15 }}>
                Fetching questions…
              </div>
            )}

            {!loading && hasFetched && questions.length === 0 && (
              <div style={{ textAlign: 'center', padding: '60px 0', color: '#bbb', fontSize: 15 }}>
                No questions found for this selection.
              </div>
            )}

            {!loading && !hasFetched && (
              <div style={{ textAlign: 'center', padding: '60px 0', color: '#ccc', fontSize: 15, border: '2px dashed #ebebeb', borderRadius: 16 }}>
                Select an exam code and question type above, then click{' '}
                <strong style={{ color: '#bbb' }}>Get Questions</strong>
              </div>
            )}

            {!loading && questions.length > 0 && (
              <>
                <ProgressBar questions={questions} />
                <div style={{ display: 'flex', gap: 8, marginBottom: 28 }}>
                  {FILTER_TABS.map(([val, label]) => (
                    <button key={val} onClick={() => setFilter(val)} style={{
                      padding: '6px 16px', borderRadius: 20, border: '2px solid',
                      borderColor: filter === val ? '#111' : '#e0e0e0',
                      background: filter === val ? '#111' : '#fff',
                      color: filter === val ? '#fff' : '#555',
                      fontSize: 13, fontWeight: 500, cursor: 'pointer', transition: 'all 0.15s',
                    }}>
                      {label}
                    </button>
                  ))}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                  {filtered.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '40px 0', color: '#ccc', fontSize: 15 }}>
                      No questions in this view.
                    </div>
                  )}
                  {filtered.map((q) => (
                    <QuestionCard key={q.id} question={q} index={questions.indexOf(q)} total={questions.length} onSetCategory={setCategory} />
                  ))}
                  <ScrollButtons />
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </>
  )
}
