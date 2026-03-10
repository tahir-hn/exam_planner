import { useState, useEffect } from 'react'
import { useMockExams } from '../hooks/useMockExams'
import { EXAM_CODES } from '../config'
import {ImageStack} from "./ImageStack.jsx";

// ─── Shared styles matching existing app ────────────────────────────────────
const card = {
  background: '#fff',
  border: '1px solid #ebebeb',
  borderRadius: 14,
  boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
  overflow: 'hidden',
}

const labelStyle = {
  fontSize: 11,
  fontWeight: 700,
  color: '#aaa',
  letterSpacing: '0.09em',
  textTransform: 'uppercase',
  marginBottom: 6,
  display: 'block',
}

const inputStyle = {
  height: 40,
  padding: '0 14px',
  borderRadius: 10,
  border: '1.5px solid #e0e0e0',
  background: '#fff',
  fontSize: 14,
  color: '#222',
  fontFamily: "'DM Sans', sans-serif",
  width: '100%',
  transition: 'border-color 0.15s',
}

const selectStyle = {
  ...inputStyle,
  appearance: 'none',
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23999' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right 12px center',
  paddingRight: 36,
  cursor: 'pointer',
}

const btnPrimary = (disabled) => ({
  height: 40,
  padding: '0 20px',
  borderRadius: 10,
  border: 'none',
  background: disabled ? '#e8e8e8' : '#111',
  color: disabled ? '#bbb' : '#fff',
  fontSize: 13,
  fontWeight: 600,
  fontFamily: "'DM Sans', sans-serif",
  cursor: disabled ? 'not-allowed' : 'pointer',
  transition: 'all 0.15s',
  whiteSpace: 'nowrap',
})

const btnDanger = {
  height: 32,
  padding: '0 14px',
  borderRadius: 8,
  border: '1.5px solid #ffd0d0',
  background: '#fff5f5',
  color: '#d44',
  fontSize: 12,
  fontWeight: 600,
  cursor: 'pointer',
  fontFamily: "'DM Sans', sans-serif",
  transition: 'all 0.15s',
}

const btnGhost = {
  height: 32,
  padding: '0 14px',
  borderRadius: 8,
  border: '1.5px solid #e0e0e0',
  background: '#fff',
  color: '#555',
  fontSize: 12,
  fontWeight: 600,
  cursor: 'pointer',
  fontFamily: "'DM Sans', sans-serif",
  transition: 'all 0.15s',
}

// ─── Add Exam Form ───────────────────────────────────────────────────────────
function AddExamForm({ onAdd, loading }) {
  const empty = { exam_date: '', start_time: '', paper_name: '', duration_minutes: '', total_marks: '', instructions: '' }
  const [form, setForm] = useState(empty)
  const [open, setOpen] = useState(false)

  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }))
  const canSubmit = form.exam_date && form.start_time && form.paper_name && form.duration_minutes && form.total_marks

  const handleSubmit = async () => {
    if (!canSubmit) return
    const result = await onAdd({
      ...form,
      duration_minutes: Number(form.duration_minutes),
      total_marks: Number(form.total_marks),
    })
    if (result) { setForm(empty); setOpen(false) }
  }

  return (
    <div style={{ marginBottom: 24 }}>
      {!open ? (
        <button onClick={() => setOpen(true)} style={btnPrimary(false)}>
          + New Mock Exam
        </button>
      ) : (
        <div style={{ ...card, padding: 24 }}>
          <p style={{ fontSize: 14, fontWeight: 600, color: '#111', marginBottom: 20 }}>New Mock Exam</p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
            <div>
              <label style={labelStyle}>Paper Name</label>
              <input style={inputStyle} placeholder="e.g. Physics Paper 1" value={form.paper_name} onChange={set('paper_name')} />
            </div>
            <div>
              <label style={labelStyle}>Exam Date</label>
              <input style={inputStyle} type="date" value={form.exam_date} onChange={set('exam_date')} />
            </div>
            <div>
              <label style={labelStyle}>Start Time</label>
              <input style={inputStyle} type="time" value={form.start_time} onChange={set('start_time')} />
            </div>
            <div>
              <label style={labelStyle}>Duration (minutes)</label>
              <input style={inputStyle} type="number" placeholder="120" value={form.duration_minutes} onChange={set('duration_minutes')} />
            </div>
            <div>
              <label style={labelStyle}>Total Marks</label>
              <input style={inputStyle} type="number" placeholder="80" value={form.total_marks} onChange={set('total_marks')} />
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={labelStyle}>Instructions (optional)</label>
            <textarea
              style={{ ...inputStyle, height: 72, padding: '10px 14px', resize: 'vertical' }}
              placeholder="Answer ALL questions…"
              value={form.instructions}
              onChange={set('instructions')}
            />
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <button style={btnPrimary(!canSubmit)} disabled={!canSubmit} onClick={handleSubmit}>
              {loading ? 'Saving…' : 'Create Exam'}
            </button>
            <button style={btnGhost} onClick={() => { setOpen(false); setForm(empty) }}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Add Question Form (multi-row) ──────────────────────────────────────────
const emptyRow = () => ({ past_exam_id: '', past_q_no: '', mock_exam_q_no: '' })

function AddQuestionForm({ examId, onAdd, onClose }) {
  const [rows, setRows] = useState([emptyRow()])
  const [saving, setSaving] = useState(false)

  const setField = (i, k) => (e) => {
    const val = e.target.value
    setRows((prev) => prev.map((r, idx) => idx === i ? { ...r, [k]: val } : r))
  }

  const addRow = () => setRows((prev) => [...prev, emptyRow()])

  const removeRow = (i) => setRows((prev) => prev.filter((_, idx) => idx !== i))

  const validRows = rows.filter((r) => r.past_exam_id && r.past_q_no && r.mock_exam_q_no)
  const canSubmit = validRows.length > 0

  const handleSubmit = async () => {
    if (!canSubmit) return
    setSaving(true)
    await Promise.all(
      validRows.map((r) =>
        onAdd(examId, {
          past_exam_id: r.past_exam_id,
          past_q_no: Number(r.past_q_no),
          mock_exam_q_no: Number(r.mock_exam_q_no),
        })
      )
    )
    setSaving(false)
    onClose()
  }

  return (
    <div style={{ background: '#f7f7f5', borderRadius: 10, padding: 16, marginTop: 12 }}>
      <p style={{ fontSize: 12, fontWeight: 700, color: '#aaa', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>
        Add Questions
      </p>

      {/* Column headers */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 28px', gap: 8, marginBottom: 6 }}>
        {['Past Exam ID', 'Past Q No', 'Mock Q No', ''].map((h) => (
          <span key={h} style={labelStyle}>{h}</span>
        ))}
      </div>

      {/* Rows */}
      {rows.map((row, i) => (
        <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 28px', gap: 8, marginBottom: 8, alignItems: 'center' }}>
          <input
            style={inputStyle} type="text" placeholder="e.g. 22101"
            value={row.past_exam_id} onChange={setField(i, 'past_exam_id')}
          />
          <input
            style={inputStyle} type="number" placeholder="3"
            value={row.past_q_no} onChange={setField(i, 'past_q_no')}
          />
          <input
            style={inputStyle} type="number" placeholder="1"
            value={row.mock_exam_q_no} onChange={setField(i, 'mock_exam_q_no')}
          />
          <button
            onClick={() => removeRow(i)}
            disabled={rows.length === 1}
            style={{
              width: 28, height: 28, borderRadius: 6,
              border: '1.5px solid #e0e0e0', background: '#fff',
              color: rows.length === 1 ? '#ddd' : '#aaa',
              fontSize: 14, cursor: rows.length === 1 ? 'default' : 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            ✕
          </button>
        </div>
      ))}

      {/* Add row + actions */}
      <button
        onClick={addRow}
        style={{ ...btnGhost, fontSize: 12, marginBottom: 14, marginTop: 2 }}
      >
        + Add Row
      </button>

      <div style={{ display: 'flex', gap: 8 }}>
        <button style={btnPrimary(!canSubmit || saving)} disabled={!canSubmit || saving} onClick={handleSubmit}>
          {saving ? 'Saving…' : `Save ${validRows.length > 1 ? `${validRows.length} Questions` : 'Question'}`}
        </button>
        <button style={btnGhost} onClick={onClose}>Cancel</button>
      </div>
    </div>
  )
}

// ─── Question Row ────────────────────────────────────────────────────────────
function QuestionRow({ q, examId, examClosed, onRemove, onChangeNo }) {
  const [editing, setEditing] = useState(false)
  const [newNo, setNewNo] = useState(String(q.mock_exam_q_no))

  const handleSave = async () => {
    await onChangeNo(examId, {
      past_exam_id: q.past_exam_id,
      past_q_no: q.past_q_no,
      new_mock_exam_q_no: Number(newNo),
    })
    setEditing(false)
  }

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '10px 0',
      borderBottom: '4px solid #ffffff',
      fontSize: 13,
      color: '#333',
      fontFamily: "'DM Mono', monospace",

    }}>
      {/* Mock Q No */}
      <div style={{
        width: 36, height: 36, borderRadius: 8,
        background: '#111', color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 12, fontWeight: 700, flexShrink: 0,
      }}>
        {q.mock_exam_q_no}
      </div>

      {/* Images stacked */}
      {q.images?.length > 0 && (
          <div style={{ padding: '0 28px 24px' ,verticalAlign: 'top'}}>
            <ImageStack images={q.images} />
          </div>
      )}

      <div style={{ flex: 1 }}>
        <span style={{ color: '#999', fontSize: 11 }}>Past Exam </span>
        <span style={{ fontWeight: 600 }}>{q.past_exam_id}</span>
        <span style={{ color: '#ccc', margin: '0 6px' }}>·</span>
        <span style={{ color: '#999', fontSize: 11 }}>Q</span>
        <span style={{ fontWeight: 600 }}>{q.past_q_no}</span>
      </div>

      { examClosed ?  null :(
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            {editing ? (
                <>
                  <input
                      style={{ ...inputStyle, width: 60, height: 30, fontSize: 12, padding: '0 8px' }}
                      type="number"
                      value={newNo}
                      onChange={(e) => setNewNo(e.target.value)}
                  />
                  <button style={{ ...btnGhost, height: 30, fontSize: 11 }} onClick={handleSave}>Save</button>
                  <button style={{ ...btnGhost, height: 30, fontSize: 11 }} onClick={() => setEditing(false)}>✕</button>
                </>
            ) : (
                <button style={{ ...btnGhost, height: 30, fontSize: 11 }} onClick={() => setEditing(true)}>
                  Reorder
                </button>
            )}
            <button style={{ ...btnDanger, height: 30, fontSize: 11 }}
                    onClick={() => onRemove(examId, q.past_exam_id, q.past_q_no)}>
              Remove
            </button>
          </div>)
      }


    </div>

  )
}

// ─── Exam Card ───────────────────────────────────────────────────────────────
function ExamCard({ exam, onRemove, onAddQuestion, onRemoveQuestion, onChangeNo, onExamClose }) {
  const [expanded, setExpanded] = useState(false)
  const [addingQ, setAddingQ] = useState(false)
  const [closeConfirm, setCloseConfirm] = useState(false)

  return (
    <div style={{ ...card, marginBottom: 16 }}>
      {/* Header */}
      <div style={{ padding: '18px 24px', display: 'flex', alignItems: 'center', gap: 16, cursor: 'pointer' }}
        onClick={() => setExpanded((p) => !p)}>

        <div style={{
          width: 40, height: 40, borderRadius: 10,
          background: '#f5f5f5', border: '1.5px solid #ebebeb',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 16, flexShrink: 0,
        }}>
          📋
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontSize: 15, fontWeight: 600, color: '#111', marginBottom: 2 }}>{exam.paper_name}</p>
          <p style={{ fontSize: 12, color: '#aaa', fontFamily: "'DM Mono', monospace" }}>
            {exam.exam_date} · {exam.start_time?.slice(0, 5)} · {exam.duration_minutes}min · {exam.total_marks} marks
          </p>
        </div>



        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{
            fontSize: 11, fontWeight: 700,
            background: '#f5f5f5', color: '#888',
            padding: '4px 10px', borderRadius: 20,
            fontFamily: "'DM Mono', monospace",
          }}>
            {exam.questions?.length ?? 0} Q
          </span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 15, fontWeight: 600, color: '#111', marginBottom: 2 }}>{exam.closed ? "Closed" : "Open"}</p>
          </div>
          <span style={{ color: '#bbb', fontSize: 18, lineHeight: 1 }}>{expanded ? '▲' : '▼'}</span>
        </div>
      </div>

      {/* Expanded body */}
      {expanded && (
        <div style={{ padding: '0 24px 20px', borderTop: '1px solid #f5f5f5' }}>

          {/* Instructions */}
          {exam.instructions && (
            <p style={{ fontSize: 13, color: '#888', fontStyle: 'italic', padding: '14px 0 8px' }}>
              {exam.instructions}
            </p>
          )}

          <div style={{ flex: 1, minWidth: 0 }}>
            {closeConfirm ? (
                <>
                  Are you sure?
                  <button style={{ ...btnGhost, height: 30, fontSize: 11 }} onClick={ () => onExamClose(exam.id)}>Yes</button>
                  <button style={{ ...btnGhost, height: 30, fontSize: 11 }} onClick={() => setCloseConfirm(false)}>✕</button>
                </>
            ) : (
                <button style={{ ...btnGhost, height: 30, fontSize: 11 }} onClick={() => setCloseConfirm(true)}>
                  <p style={{ fontSize: 15, fontWeight: 600, color: '#111', marginBottom: 2 }}>{exam.closed ? "" : "Close Exam"}</p>
                </button>
            )}

          </div>

          {/* Questions list */}
          <div style={{ marginTop: 12 }}>
            {exam.questions?.length === 0 && (
              <p style={{ fontSize: 13, color: '#ccc', padding: '12px 0' }}>No questions added yet.</p>
            )}
            {exam.questions
              ?.slice()
              .sort((a, b) => a.mock_exam_q_no - b.mock_exam_q_no)
              .map((q) => (
                <QuestionRow
                  key={`${q.past_exam_id}-${q.past_q_no}`}
                  q={q}
                  examId={exam.id}
                  examClosed={exam.closed}
                  onRemove={onRemoveQuestion}
                  onChangeNo={onChangeNo}
                />
              ))}
          </div>

          {/* Add question form */}
          {addingQ ? (
            <AddQuestionForm examId={exam.id} onAdd={onAddQuestion} onClose={() => setAddingQ(false)} />
          ) : (
            <button style={{ ...btnGhost, marginTop: 14 }} onClick={() => setAddingQ(true)}>
              + Add Question
            </button>
          )}

          {/* Delete exam */}
          <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid #f5f5f5' }}>
            <button style={btnDanger} onClick={() => onRemove(exam.id)}>
              Delete Exam
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Main Page ───────────────────────────────────────────────────────────────
export function MockExamPage() {
  const {
    exams, loading, error,
    fetchExams, addMockExam, removeMockExam,
    addQuestion, removeQuestion, changeQuestionNo, onExamClose
  } = useMockExams()

  useEffect(() => { fetchExams() }, [fetchExams])

  return (
    <div style={{ padding: '40px 36px 100px', maxWidth: 860 }}>
      {/* Title */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{
          fontSize: 26, fontWeight: 600,
          fontFamily: "'DM Sans', sans-serif",
          letterSpacing: '-0.02em', color: '#111', marginBottom: 4,
        }}>
          Mock Exams
        </h1>
        <p style={{ fontSize: 14, color: '#999' }}>
          Build mock exams by selecting questions from past papers
        </p>
      </div>

      {/* Error banner */}
      {error && (
        <div style={{
          background: '#fff5f5', border: '1px solid #ffd0d0',
          borderRadius: 10, padding: '12px 18px',
          fontSize: 13, color: '#c33', marginBottom: 20,
        }}>
          {error}
        </div>
      )}

      {/* Add exam form */}
      <AddExamForm onAdd={addMockExam} loading={loading} />

      {/* List */}
      {loading && (
        <div style={{ textAlign: 'center', padding: '60px 0', color: '#bbb', fontSize: 15 }}>
          Loading exams…
        </div>
      )}

      {!loading && exams.length === 0 && (
        <div style={{
          textAlign: 'center', padding: '60px 0', color: '#ccc', fontSize: 15,
          border: '2px dashed #ebebeb', borderRadius: 16,
        }}>
          No mock exams yet — create one above
        </div>
      )}

      {!loading && exams.map((exam) => (
        <ExamCard
          key={exam.id}
          exam={exam}
          onRemove={removeMockExam}
          onAddQuestion={addQuestion}
          onRemoveQuestion={removeQuestion}
          onChangeNo={changeQuestionNo}
          onExamClose={onExamClose}
        />
      ))}
    </div>
  )
}
