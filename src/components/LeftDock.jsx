export function LeftDock({ questions, activeId, onSelect }) {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: 64,
        height: '100vh',
        background: '#fff',
        borderRight: '1px solid #ebebeb',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 16,
        paddingBottom: 16,
        gap: 5,
        overflowY: 'auto',
        zIndex: 100,
      }}
    >
      <div
        style={{
          fontSize: 9,
          fontWeight: 700,
          color: '#ccc',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          marginBottom: 10,
          writingMode: 'vertical-rl',
          transform: 'rotate(180deg)',
        }}
      >
        Q#
      </div>

      {questions.map((q, i) => {
        const isActive = q.id === activeId
        const isDone = q.category !== null
        return (
          <button
            key={q.id}
            onClick={() => onSelect(q.id)}
            title={`Q${i + 1}${isDone ? ` — Cat. ${q.category}` : ' — Uncategorized'}`}
            style={{
              width: 42,
              height: 42,
              borderRadius: 10,
              border: isActive
                ? '2px solid #111'
                : isDone
                ? '2px solid #d0d0d0'
                : '2px solid #f0f0f0',
              background: isActive ? '#111' : isDone ? '#f5f5f5' : '#fafafa',
              color: isActive ? '#fff' : isDone ? '#444' : '#ccc',
              fontFamily: "'DM Mono', monospace",
              fontSize: 11,
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.15s',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              lineHeight: 1,
              gap: 2,
              flexShrink: 0,
              padding: 0,
            }}
          >
            <span>{i + 1}</span>
            {isDone && (
              <span style={{ fontSize: 8, opacity: 0.8 }}>{q.category}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}
