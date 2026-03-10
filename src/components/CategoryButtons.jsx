export function CategoryButtons({ selected, saving, ai_cats, onSelect }) {
  const bars = [{ color:'#4ade80' }, { color: '#facc15' }, { color: '#f87171' }]
  console.log(ai_cats)
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>

      {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => {
        const isSelected = selected === n
        return (
          <button
            key={n}
            onClick={() => onSelect(n)}
            disabled={saving}
            title={`Category ${n}`}
            style={{
              width: 52,
              height: 70,
              borderRadius: 10,
              border: isSelected ? '2px solid #111' : '2px solid #e0e0e0',
              background: isSelected ? '#111' : '#fafafa',
              color: isSelected ? '#fff' : '#555',
              fontFamily: "'DM Mono', monospace",
              fontSize: 14,
              fontWeight: 600,
              cursor: saving ? 'wait' : 'pointer',
              transition: 'all 0.12s ease',
              opacity: saving ? 0.5 : 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'flex-end',
              padding: '8px 0',
              gap: 7,
            }}
          >
            {/* 3 vertical color bars */}
            <div
              style={{
                display: 'flex',
                gap: 3,
                alignItems: 'stretch',
                height: 30,
                flexShrink: 0,
              }}
            >
              {(bars || []).slice(0, 3).map((bar, bi) => (
                <div
                  key={bi}
                  style={{
                    width: 9,
                    height: '100%',
                    borderRadius: 3,
                    background:  n === ai_cats[bi] ? bars[bi].color : '',
                    opacity: isSelected ? 0.85 : 1,
                    transition: 'opacity 0.12s',
                  }}
                />
              ))}
            </div>

            {/* Number */}
            <span style={{ lineHeight: 1, flexShrink: 0 }}>{n}</span>
          </button>
        )
      })}
    </div>
  )
}
