import { ImageStack } from './ImageStack'
import { CategoryButtons } from './CategoryButtons'

export function QuestionCard({ question, index, total, onSetCategory }) {
  const { id,  images, category, exam_id, q_no, total_marks, claude_cat, chatgpt_cat, gemini_cat, saving, saveError } = question

  return (
    <div
      id={`question-${id}`}
      style={{
        background: '#fff',
        borderRadius: 16,
        overflow: 'hidden',
        boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
        border: '1px solid #ebebeb',
        scrollMarginTop: 32,
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '18px 28px',
          borderBottom: '1px solid #f0f0f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: '#bbb',
            letterSpacing: '0.1em',
            fontFamily: "'DM Mono', monospace",
          }}
        >
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {saving && (
            <span style={{ fontSize: 12, color: '#aaa' }}>Saving…</span>
          )}
          {saveError && (
            <span style={{ fontSize: 12, color: '#e55' }}>
              Failed — try again
            </span>
          )}

          {category && !saving && (
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                background: '#111',
                color: '#fff',
                padding: '4px 12px',
                borderRadius: 20,
                fontFamily: "'DM Mono', monospace",
              }}
            >
              Category {category} {exam_id}, {q_no}, {total_marks}
            </span>
          )}

        </div>
      </div>

      {/* Question text */}
      <div style={{ padding: '24px 28px 20px' }}>
        <p
          style={{
            fontSize: 16,
            lineHeight: 1.7,
            color: '#1a1a1a',
            fontFamily: "'Lora', serif",
          }}
        >

        </p>
      </div>

      {/* Images stacked */}
      {images?.length > 0 && (
        <div style={{ padding: '0 28px 24px' }}>
          <ImageStack images={images} />
        </div>
      )}

      {/* Category footer */}
      <div
        style={{
          padding: '18px 28px',
          borderTop: '1px solid #f0f0f0',
          background: '#fafafa',
        }}
      >
        <p
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: '#aaa',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: 12,
          }}
        >
          Assign Category
        </p>
        <CategoryButtons
          selected={category}
          saving={saving}
          ai_cats={[claude_cat, chatgpt_cat, gemini_cat]}
          onSelect={(cat) => onSetCategory(id, cat)}
        />
      </div>
    </div>
  )
}
