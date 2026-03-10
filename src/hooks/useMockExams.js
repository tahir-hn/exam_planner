import { useState, useCallback } from 'react'
import { API_BASE } from '../config'

async function apiFetch(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Request failed')
  return data
}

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

  const addMockExam = useCallback(async (payload) => {
    setError(null)
    try {
      const data = await apiFetch('/mock-exams', {
        method: 'POST',
        body: JSON.stringify(payload),
      })
      setExams((prev) => [...prev, data])
      return data
    } catch (err) {
      setError(err.message)
      return null
    }
  }, [])

  const removeMockExam = useCallback(async (examId) => {
    setError(null)
    try {
      await apiFetch(`/mock-exams/${examId}`, { method: 'DELETE' })
      setExams((prev) => prev.filter((e) => e.id !== examId))
      return true
    } catch (err) {
      setError(err.message)
      return false
    }
  }, [])

  const addQuestion = useCallback(async (examId, payload) => {
    setError(null)
    try {
      const q = await apiFetch(`/mock-exams/${examId}/questions`, {
        method: 'POST',
        body: JSON.stringify(payload),
      })
      setExams((prev) =>
        prev.map((e) =>
          e.id === examId ? { ...e, questions: [...e.questions, q] } : e
        )
      )
      return q
    } catch (err) {
      setError(err.message)
      return null
    }
  }, [])

  const removeQuestion = useCallback(async (examId, pastExamId, pastQNo) => {
    setError(null)
    try {
      const params = new URLSearchParams({ past_exam_id: pastExamId, past_q_no: pastQNo })
      await apiFetch(`/mock-exams/${examId}/questions?${params}`, { method: 'DELETE' })
      setExams((prev) =>
        prev.map((e) =>
          e.id === examId
            ? {
                ...e,
                questions: e.questions.filter(
                  (q) => !(q.past_exam_id === pastExamId && q.past_q_no === pastQNo)
                ),
              }
            : e
        )
      )
      return true
    } catch (err) {
      setError(err.message)
      return false
    }
  }, [])

  const onExamClose = useCallback(async (examId) => {
    setError(null)
    try {
      const data = await apiFetch(`/close-mock-exam/${examId}`, { method: 'POST' })
      setExams((prev) => prev.filter((e) => e.id !== examId))
      setExams((prev) => [...prev, data])
      return data
    } catch (err) {
      setError(err.message)
      return null
    }
  }, [])


  const changeQuestionNo = useCallback(async (examId, payload) => {
    setError(null)
    try {
      const updated = await apiFetch(`/mock-exams/${examId}/questions`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
      })
      setExams((prev) =>
        prev.map((e) =>
          e.id === examId
            ? {
                ...e,
                questions: e.questions.map((q) =>
                  q.past_exam_id === payload.past_exam_id && q.past_q_no === payload.past_q_no
                    ? { ...q, mock_exam_q_no: updated.mock_exam_q_no }
                    : q
                ),
              }
            : e
        )
      )
      return updated
    } catch (err) {
      setError(err.message)
      return null
    }
  }, [])

  return {
    exams,
    loading,
    error,
    fetchExams,
    addMockExam,
    removeMockExam,
    addQuestion,
    removeQuestion,
    changeQuestionNo,
    onExamClose,
  }
}
