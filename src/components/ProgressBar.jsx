export function ProgressBar({ questions }) {
  const done = questions.filter((q) => q.category !== null).length
  const pct = questions.length ? (done / questions.length) * 100 : 0

  return (
    <div style={{ marginBottom: 28 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: 8,
        }}
      >
        <span style={{ fontSize: 13, fontWeight: 600, color: '#555' }}>
          Progress
        </span>
        <span
          style={{
            fontSize: 13,
            fontFamily: "'DM Mono', monospace",
            color: '#777',
          }}
        >
          {done} / {questions.length} categorized
        </span>
      </div>
      <div style={{ height: 5, background: '#efefef', borderRadius: 99 }}>
        <div
          style={{
            height: '100%',
            width: `${pct}%`,
            background: '#111',
            borderRadius: 99,
            transition: 'width 0.4s ease',
          }}
        />
      </div>
    </div>
  )
}
