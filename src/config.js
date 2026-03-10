// ─── API ──────────────────────────────────────────────────────────────────────
// GET  /questions?exam_code=X&question_type=Y  → Question[]
// PUT  /questions/:id                          → body: { category: number }
export const API_BASE = 'http://127.0.0.1:5000'

// ─── DROPDOWN OPTIONS (update as needed) ─────────────────────────────────────
export const EXAM_CODES = [
  '2210',
  '40241',
  '40242',
  '50541',
  '50542',
  '50544',
]

export const QUESTION_TYPES = [
  '0',
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10'
]

export const MOCK_EXAMS_IDS = [
  '0',
  '5',
]
