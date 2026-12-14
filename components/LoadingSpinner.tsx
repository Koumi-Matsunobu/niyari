'use client'

export default function LoadingSpinner({ label }: { label?: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '20px 0' }}>
      <div style={{
        width: 16,
        height: 16,
        border: '1.5px solid #222',
        borderTop: '1.5px solid #a855f7',
        borderRadius: '50%',
        animation: 'spin 0.7s linear infinite',
        flexShrink: 0,
      }} />
      {label && <p style={{ color: '#444', fontSize: 13, letterSpacing: '0.05em' }}>{label}</p>}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
