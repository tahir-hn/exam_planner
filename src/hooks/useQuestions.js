import { useState, useCallback } from 'react'
import { API_BASE } from '../config'

// ─────────────────────────────────────────────
// Shared fetch helper (mock exam API)
// ─────────────────────────────────────────────
async function apiFetch(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Request failed')
  return data
}


// ─────────────────────────────────────────────
// useQuestions (existing)
// ─────────────────────────────────────────────
export function useQuestions() {
  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(false)
  const [hasFetched, setHasFetched] = useState(false)

  const fetchQuestions = async (examCode, category) => {
    setLoading(true)
    setQuestions([])
    setHasFetched(false)
    try {
      const url = `${API_BASE}/next_10_questions/${encodeURIComponent(examCode)}/${encodeURIComponent(category)}`
      const res = await fetch(url)
      if (!res.ok) throw new Error(`Server error ${res.status}`)
      const data = await res.json()
      setQuestions(data)
    } catch {
      // Fallback to mock data in dev
      // setQuestions(makeMockQuestions(examCode, category))
    } finally {
      setLoading(false)
      setHasFetched(true)
    }
  }

  const setCategory = async (id, category) => {
    // Optimistic update
    setQuestions((prev) =>
        prev.map((q) =>
            q.id === id ? { ...q, category, saving: true, saveError: false } : q
        )
    )
    try {
      let exam_id = id.substring(0, 9)
      let q_no = id.substring(9)
      await fetch(`${API_BASE}/update_question_category/${exam_id}/${q_no}/${category}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category }),
      })
      setQuestions((prev) =>
          prev.map((q) => (q.id === id ? { ...q, saving: false } : q))
      )
    } catch {
      // Revert on failure
      setQuestions((prev) =>
          prev.map((q) =>
              q.id === id
                  ? { ...q, category: null, saving: false, saveError: true }
                  : q
          )
      )
    }
  }

  return { questions, loading, hasFetched, fetchQuestions, setCategory }
}


// ─────────────────────────────────────────────
// useMockExams — get all mock exams
// ─────────────────────────────────────────────
export function useMockExams() {
  const [exams, setExams]     = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)

  const fetchExams = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await apiFetch('/mock-exams')
      setExams(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  return { exams, loading, error, fetchExams }
}


// ─────────────────────────────────────────────
// useMockExam — get single mock exam with questions
// ─────────────────────────────────────────────
export function useMockExam() {
  const [exam, setExam]       = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)

  const fetchExam = useCallback(async (examId) => {
    setLoading(true)
    setError(null)
    try {
      const data = await apiFetch(`/mock-exams/${examId}`)
      setExam(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  return { exam, loading, error, fetchExam }
}


// ─────────────────────────────────────────────
// useAddMockExam — create a mock exam
// ─────────────────────────────────────────────
// payload: { exam_date, start_time, paper_name, duration_minutes, total_marks, instructions? }
export function useAddMockExam() {
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)

  const addMockExam = useCallback(async (payload) => {
    setLoading(true)
    setError(null)
    try {
      return await apiFetch('/mock-exams', {
        method: 'POST',
        body: JSON.stringify(payload),
      })
    } catch (err) {
      setError(err.message)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  return { addMockExam, loading, error }
}


// ─────────────────────────────────────────────
// useRemoveMockExam — delete a mock exam
// ─────────────────────────────────────────────
export function useRemoveMockExam() {
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)

  const removeMockExam = useCallback(async (examId) => {
    setLoading(true)
    setError(null)
    try {
      return await apiFetch(`/mock-exams/${examId}`, { method: 'DELETE' })
    } catch (err) {
      setError(err.message)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  return { removeMockExam, loading, error }
}


// ─────────────────────────────────────────────
// useAddQuestion — add a question to a mock exam
// ─────────────────────────────────────────────
// payload: { past_exam_id, past_q_no, mock_exam_q_no }
export function useAddQuestion() {
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)

  const addQuestion = useCallback(async (examId, payload) => {
    setLoading(true)
    setError(null)
    try {
      return await apiFetch(`/mock-exams/${examId}/questions`, {
        method: 'POST',
        body: JSON.stringify(payload),
      })
    } catch (err) {
      setError(err.message)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  return { addQuestion, loading, error }
}


// ─────────────────────────────────────────────
// useRemoveQuestion — remove a question from a mock exam
// ─────────────────────────────────────────────
export function useRemoveQuestion() {
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)

  const removeQuestion = useCallback(async (examId, pastExamId, pastQNo) => {
    setLoading(true)
    setError(null)
    try {
      const params = new URLSearchParams({ past_exam_id: pastExamId, past_q_no: pastQNo })
      return await apiFetch(`/mock-exams/${examId}/questions?${params}`, { method: 'DELETE' })
    } catch (err) {
      setError(err.message)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  return { removeQuestion, loading, error }
}


// ─────────────────────────────────────────────
// useChangeQuestionNo — update mock_exam_q_no
// ─────────────────────────────────────────────
// payload: { past_exam_id, past_q_no, new_mock_exam_q_no }
export function useChangeQuestionNo() {
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)

  const changeQuestionNo = useCallback(async (examId, payload) => {
    setLoading(true)
    setError(null)
    try {
      return await apiFetch(`/mock-exams/${examId}/questions`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
      })
    } catch (err) {
      setError(err.message)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  return { changeQuestionNo, loading, error }
}
