'use client'

type Props = {
  title: string
  body: string
  color: string
}

export default function CategoryPanel({ title, body, color }: Props) {
  return (
    <div style={{
      background: '#111',
      border: '1px solid #1f1f1f',
      borderLeft: `3px solid ${color}`,
      borderRadius: 8,
      padding: '16px 20px',
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
    }}>
      <p style={{ fontWeight: 700, color: '#f0f0f0', fontSize: 14, margin: 0 }}>{title}</p>
      <p style={{ color: '#aaa', fontSize: 13, lineHeight: 1.7, margin: 0 }}>{body}</p>
    </div>
  )
}
