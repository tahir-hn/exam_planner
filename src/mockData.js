// Fallback mock data used when the API is unreachable (dev mode)
const BAR_PALETTES = [
  [{ color: '#4ade80' }, { color: '#facc15' }, { color: '#f87171' }],
  [{ color: '#60a5fa' }, { color: '#a78bfa' }, { color: '#f472b6' }],
  [{ color: '#34d399' }, { color: '#fb923c' }, { color: '#f87171' }],
  [{ color: '#4ade80' }, { color: '#4ade80' }, { color: '#facc15' }],
  [{ color: '#f87171' }, { color: '#facc15' }, { color: '#4ade80' }],
  [{ color: '#60a5fa' }, { color: '#60a5fa' }, { color: '#f87171' }],
]

const SAMPLE_TEXTS = [
  'What is the primary function of mitochondria in a cell?',
  "Describe Newton's second law of motion.",
  'Solve: 2x² + 5x − 3 = 0',
  'Explain the process of photosynthesis.',
  'What causes ocean tides?',
  'Define the Pythagorean theorem.',
]

export function makeMockQuestions(examCode, questionType) {
  return Array.from({ length: 6 }, (_, i) => ({
    id: `${examCode}-${i + 1}`,
    text: `[${examCode} · ${questionType}] Question ${i + 1}: ${SAMPLE_TEXTS[i]}`,
    images: [
      `https://picsum.photos/seed/${examCode}${i}a/800/500`,
      `https://picsum.photos/seed/${examCode}${i}b/800/500`,
    ],
    bars: BAR_PALETTES[i % BAR_PALETTES.length],
    category: null,
  }))
}
