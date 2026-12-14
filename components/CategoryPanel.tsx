'use client'

type Props = {
  title: string
  body: string
  color: string
}

export default function CategoryPanel({ title, body, color }: Props) {
  return (
    <div style={{
      background: '#0f0f0f',
      border: '1px solid #1a1a1a',
      borderLeft: `2px solid ${color}`,
      borderRadius: '0 8px 8px 0',
      padding: '16px 18px',
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
    }}>
      <p style={{
        fontWeight: 700,
        color: '#d4d4d4',
        fontSize: 'clamp(12px, 3vw, 13px)',
        lineHeight: 1.5,
      }}>
        {title}
      </p>
      <p style={{
        color: '#666',
        fontSize: 'clamp(11px, 2.5vw, 12px)',
        lineHeight: 1.8,
      }}>
        {body}
      </p>
    </div>
  )
}
