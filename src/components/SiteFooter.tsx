// Bottom row shared by every page except /print. Home renders it inside ContactSection.
export function SiteFooter() {
  return (
    <div style={{
      marginTop: '64px', paddingTop: '24px',
      borderTop: '1px solid rgba(255,255,255,0.05)',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    }}>
      <span style={{ fontFamily: 'ui-monospace, monospace', fontSize: '12px', color: 'rgba(255,255,255,0.2)' }}>
        lucholabs.dev
      </span>
      <span style={{ fontFamily: 'ui-monospace, monospace', fontSize: '11px', color: 'rgba(255,255,255,0.15)' }}>
        Bogotá, Colombia
      </span>
    </div>
  )
}
