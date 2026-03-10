export function ImageStack({ images }) {
  if (!images?.length) return null
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {images.map((src, i) => (
        <div
          key={i}
          style={{
            borderRadius: 10,
            overflow: 'hidden',
            background: '#f0f0f0',
            lineHeight: 0,
          }}
        >
          <img
            src={src}
            alt={`Image ${i + 1}`}
            style={{ width: '100%', display: 'block' }}
            loading="lazy"
          />
        </div>
      ))}
    </div>
  )
}
