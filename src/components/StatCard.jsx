export default function StatCard({ title, value, icon, gradientClass, subtext, iconBg }) {
  return (
    <div className={`da-card da-card-hover p-3 ${gradientClass}`}>
      <div className="d-flex align-items-start justify-content-between">
        <div>
          <p style={{ margin: 0, fontSize: 11, fontWeight: 700, color: 'rgba(0,0,0,0.42)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            {title}
          </p>
          <p style={{ margin: '7px 0 0', fontSize: 28, fontWeight: 900, color: 'var(--text-dark)', fontFamily: 'var(--font-display)', lineHeight: 1 }}>
            {value}
          </p>
          {subtext && (
            <p style={{ margin: '4px 0 0', fontSize: 11.5, color: 'var(--text-muted)', fontWeight: 500 }}>
              {subtext}
            </p>
          )}
        </div>
        <div
          style={{ width: 44, height: 44, borderRadius: 12, background: iconBg || 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--teal-600)', flexShrink: 0 }}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}
