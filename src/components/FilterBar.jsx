import { useState } from 'react'
import {EXAM_CODES, MOCK_EXAMS_IDS, QUESTION_TYPES} from '../config'

function Spinner() {
  return (
    <span
      style={{
        width: 14,
        height: 14,
        borderRadius: '50%',
        border: '2px solid rgba(255,255,255,0.3)',
        borderTopColor: '#fff',
        display: 'inline-block',
        animation: 'spin 0.7s linear infinite',
      }}
    />
  )
}

const selectStyle = {
  height: 42,
  padding: '0 36px 0 14px',
  borderRadius: 10,
  border: '1.5px solid #e0e0e0',
  background: '#fff',
  fontSize: 14,
  color: '#222',
  fontFamily: "'DM Sans', sans-serif",
  cursor: 'pointer',
  appearance: 'none',
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23999' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right 12px center',
  minWidth: 180,
  transition: 'border-color 0.15s',
}

export function FilterBar({ onFetch, loading }) {
  const [examCode, setExamCode] = useState('')
  const [questionType, setQuestionType] = useState('')
  const [mockExmaId, setMockExmaId] = useState('')

  const canFetch = examCode && questionType && !loading

  return (
    <div
      style={{
        background: '#fff',
        border: '1px solid #ebebeb',
        borderRadius: 14,
        padding: '20px 24px',
        marginBottom: 32,
        display: 'flex',
        alignItems: 'flex-end',
        gap: 14,
        flexWrap: 'wrap',
        boxShadow: '0 1px 8px rgba(0,0,0,0.05)',
      }}
    >
      {/* Exam Code */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <label
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: '#aaa',
            letterSpacing: '0.09em',
            textTransform: 'uppercase',
          }}
        >
          Exam Code
        </label>
        <select
          value={examCode}
          onChange={(e) => setExamCode(e.target.value)}
          style={selectStyle}
        >
          <option value="">Select exam…</option>
          {EXAM_CODES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Question Type */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <label
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: '#aaa',
            letterSpacing: '0.09em',
            textTransform: 'uppercase',
          }}
        >
          Question Type
        </label>
        <select
          value={questionType}
          onChange={(e) => setQuestionType(e.target.value)}
          style={selectStyle}
        >
          <option value="">Select type…</option>
          {QUESTION_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

        {/* Mock Exam */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label
                style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: '#aaa',
                    letterSpacing: '0.09em',
                    textTransform: 'uppercase',
                }}
            >
                Mock Exam Id
            </label>
            <select
                value={mockExmaId}
                onChange={(e) => setMockExmaId(e.target.value)}
                style={selectStyle}
            >
                <option value="">Select type…</option>
                {MOCK_EXAMS_IDS.map((t) => (
                    <option key={t} value={t}>
                        {t}
                    </option>
                ))}
            </select>
        </div>

      {/* Fetch Button */}
      <button
        onClick={() => canFetch && onFetch(examCode, questionType)}
        disabled={!canFetch}
        style={{
          height: 42,
          padding: '0 24px',
          borderRadius: 10,
          border: 'none',
          background: canFetch ? '#111' : '#e8e8e8',
          color: canFetch ? '#fff' : '#bbb',
          fontSize: 14,
          fontWeight: 600,
          fontFamily: "'DM Sans', sans-serif",
          cursor: canFetch ? 'pointer' : 'not-allowed',
          transition: 'all 0.15s',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          whiteSpace: 'nowrap',
          alignSelf: 'flex-end',
        }}
      >
        {loading ? (
          <>
            <Spinner /> Loading…
          </>
        ) : (
          <>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M7 1v12M1 7h12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            Get Questions
          </>
        )}
      </button>
    </div>
  )
}
