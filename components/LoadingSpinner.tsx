'use client'

export default function LoadingSpinner({ label }: { label?: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, padding: '40px 0' }}>
      <div style={{
        width: 36,
        height: 36,
        border: '3px solid #1f1f1f',
        borderTop: '3px solid #e8ff00',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite',
      }} />
      {label && <p style={{ color: '#666', fontSize: 14 }}>{label}</p>}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
