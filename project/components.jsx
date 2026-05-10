// Shared components for the Prospera prototype.
// All exports go to window so other Babel-scripted files can reach them.

const { useState, useEffect, useRef, useMemo } = React;

/* ===== Icons (line-art, minimal) ===== */
const Icon = ({ name, size = 16, stroke = 1.5 }) => {
  const props = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (name) {
    case 'arrow-right': return <svg {...props}><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
    case 'arrow-up-right': return <svg {...props}><path d="M7 17 17 7M8 7h9v9"/></svg>;
    case 'check': return <svg {...props}><path d="M4 12l5 5L20 6"/></svg>;
    case 'plus': return <svg {...props}><path d="M12 5v14M5 12h14"/></svg>;
    case 'minus': return <svg {...props}><path d="M5 12h14"/></svg>;
    case 'x': return <svg {...props}><path d="M6 6l12 12M18 6 6 18"/></svg>;
    case 'search': return <svg {...props}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>;
    case 'home': return <svg {...props}><path d="M3 11l9-7 9 7v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/></svg>;
    case 'building': return <svg {...props}><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 8h2a2 2 0 0 1 2 2v11M8 7h2M8 11h2M8 15h2"/></svg>;
    case 'user': return <svg {...props}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/></svg>;
    case 'doc': return <svg {...props}><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 14h6M9 18h4"/></svg>;
    case 'shield': return <svg {...props}><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/></svg>;
    case 'scale': return <svg {...props}><path d="M12 3v18M5 21h14M5 9 3 14h4l-2-5ZM19 9l-2 5h4l-2-5ZM5 9l7-3 7 3"/></svg>;
    case 'wallet': return <svg {...props}><path d="M3 7a2 2 0 0 1 2-2h14v4M3 7v11a2 2 0 0 0 2 2h14V11H5a2 2 0 0 1-2-2"/><circle cx="16" cy="14.5" r="1.2" fill="currentColor"/></svg>;
    case 'compass': return <svg {...props}><circle cx="12" cy="12" r="9"/><path d="m15 9-2 6-4 2 2-6z"/></svg>;
    case 'globe': return <svg {...props}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>;
    case 'calendar': return <svg {...props}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>;
    case 'bell': return <svg {...props}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9ZM10 21a2 2 0 0 0 4 0"/></svg>;
    case 'upload': return <svg {...props}><path d="M12 4v12M7 9l5-5 5 5M5 20h14"/></svg>;
    case 'pen': return <svg {...props}><path d="m4 20 4-1L20 7l-3-3L5 16l-1 4ZM14 6l3 3"/></svg>;
    case 'sparkle': return <svg {...props}><path d="M12 3v6M12 15v6M3 12h6M15 12h6"/></svg>;
    case 'lock': return <svg {...props}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>;
    case 'fingerprint': return <svg {...props}><path d="M5 13a7 7 0 0 1 14-1M8 18a6 6 0 0 1 1-9 5 5 0 0 1 8 4M11 21a8 8 0 0 1 .5-9M14 21c-1-2-1-5 0-7"/></svg>;
    case 'map-pin': return <svg {...props}><path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/></svg>;
    case 'briefcase': return <svg {...props}><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/></svg>;
    case 'chart': return <svg {...props}><path d="M4 20V8M10 20v-6M16 20v-9M22 20H2"/></svg>;
    case 'circle': return <svg {...props}><circle cx="12" cy="12" r="9"/></svg>;
    case 'circle-dot': return <svg {...props}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>;
    case 'menu': return <svg {...props}><path d="M4 6h16M4 12h16M4 18h16"/></svg>;
    case 'help': return <svg {...props}><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4 2c-1 .7-1.5 1.2-1.5 2.5M12 17h.01"/></svg>;
    case 'list': return <svg {...props}><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>;
    case 'grid': return <svg {...props}><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>;
    case 'flag': return <svg {...props}><path d="M4 21V4M4 4h12l-2 4 2 4H4"/></svg>;
    case 'play': return <svg {...props}><path d="M6 4l14 8-14 8z" fill="currentColor"/></svg>;
    case 'arrow-down': return <svg {...props}><path d="M12 5v14M6 13l6 6 6-6"/></svg>;
    default: return null;
  }
};

/* ===== Brand mark ===== */
const Brand = ({ size = 'md' }) => (
  <div className="brand" style={{ borderBottom: 0, padding: 0, margin: 0 }}>
    <div className="brand-mark" style={ size === 'lg' ? { width: 38, height: 38, fontSize: 24, borderRadius: 9 } : {}}>P</div>
    <div>
      <div className="brand-name" style={size === 'lg' ? { fontSize: 24 } : {}}>Próspera</div>
      <div className="brand-sub">ZEDE · Roatán</div>
    </div>
  </div>
);

/* ===== Money formatter ===== */
const usd = (n) => '$' + n.toLocaleString('en-US');

/* ===== Pill ===== */
const Pill = ({ children, kind = '', dot = false, style = {} }) => (
  <span className={`pill ${kind} ${dot ? 'dot' : ''}`} style={style}>{children}</span>
);

/* ===== Step indicator ===== */
const Stepper = ({ steps, current }) => (
  <div className="steps">
    {steps.map((s, i) => (
      <React.Fragment key={i}>
        <div className="step" data-state={i < current ? 'done' : i === current ? 'active' : ''}>
          <span className="num">{i < current ? <Icon name="check" size={11} stroke={2.5}/> : i + 1}</span>
          <span>{s}</span>
        </div>
        {i < steps.length - 1 && <div className="step-divider" data-state={i < current ? 'done' : ''} />}
      </React.Fragment>
    ))}
  </div>
);

/* ===== Section header ===== */
const SectionHead = ({ eyebrow, title, sub, right }) => (
  <header style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24, marginBottom: 28 }}>
    <div>
      {eyebrow && <div className="eyebrow" style={{ marginBottom: 10 }}>{eyebrow}</div>}
      <h1 className="h-display" style={{ fontSize: 44, margin: 0 }}>{title}</h1>
      {sub && <p style={{ color: 'var(--ink-3)', maxWidth: 620, marginTop: 12, fontSize: 15 }}>{sub}</p>}
    </div>
    {right}
  </header>
);

/* ===== Striped placeholder ===== */
const Placeholder = ({ label, h = 200, style = {} }) => (
  <div className="placeholder-img" style={{ height: h, ...style }}>{label}</div>
);

/* ===== Avatar ===== */
const Avatar = ({ initials, size = 36, tone = 'ink' }) => (
  <div style={{
    width: size, height: size, borderRadius: '50%',
    background: tone === 'ink' ? 'var(--ink)' : 'var(--accent)',
    color: 'var(--bg)',
    display: 'grid', placeItems: 'center',
    fontFamily: 'var(--serif)', fontSize: size * 0.42, fontStyle: 'italic',
  }}>{initials}</div>
);

/* ===== Receipt sidebar (cost calculator) ===== */
const Receipt = ({ items, title = 'Year-one total' }) => {
  const total = items.filter(i => i.on !== false).reduce((s, i) => s + i.amount, 0);
  return (
    <div className="receipt">
      <div className="eyebrow" style={{ marginBottom: 12 }}>Running cost</div>
      {items.map((it, i) => (
        <div key={i} className="receipt-row" style={{ opacity: it.on === false ? 0.35 : 1 }}>
          <span className="label">
            <span className="num" style={{ color: 'var(--ink-4)' }}>{String(i + 1).padStart(2, '0')}</span>
            {it.label}
          </span>
          <span className="num">{it.on === false ? '—' : usd(it.amount)}</span>
        </div>
      ))}
      <div className="receipt-total">
        <span style={{ fontFamily: 'var(--serif)', fontSize: 16, color: 'var(--ink-3)' }}>{title}</span>
        <span className="num">{usd(total)}</span>
      </div>
      <div style={{ fontSize: 11, color: 'var(--ink-4)', marginTop: 8, fontFamily: 'var(--mono)' }}>
        Recurring annually unless noted
      </div>
    </div>
  );
};

/* ===== Toggle switch ===== */
const Toggle = ({ checked, onChange, label }) => (
  <label style={{ display: 'inline-flex', alignItems: 'center', gap: 10, cursor: 'pointer', userSelect: 'none' }}>
    <span
      onClick={() => onChange(!checked)}
      style={{
        width: 36, height: 20, borderRadius: 999,
        background: checked ? 'var(--ink)' : 'var(--line-2)',
        position: 'relative', transition: 'background .15s ease',
      }}
    >
      <span style={{
        position: 'absolute', top: 2, left: checked ? 18 : 2,
        width: 16, height: 16, borderRadius: '50%',
        background: 'white',
        transition: 'left .15s ease',
        boxShadow: '0 1px 2px rgba(0,0,0,.2)'
      }} />
    </span>
    {label && <span style={{ fontSize: 14 }}>{label}</span>}
  </label>
);

/* ===== Marquee ticker (for marketing) ===== */
const Marquee = ({ items }) => (
  <div style={{ overflow: 'hidden', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', padding: '14px 0' }}>
    <div style={{
      display: 'flex', gap: 56, whiteSpace: 'nowrap',
      animation: 'marquee 50s linear infinite'
    }}>
      {[...items, ...items, ...items].map((t, i) => (
        <span key={i} className="mono" style={{ fontSize: 12, letterSpacing: '0.12em', color: 'var(--ink-3)', textTransform: 'uppercase' }}>
          ◇  {t}
        </span>
      ))}
    </div>
    <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-33.33%); } }`}</style>
  </div>
);

/* ===== Modal ===== */
const Modal = ({ open, onClose, children, width = 720 }) => {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, background: 'oklch(0.20 0.02 250 / 0.4)',
      display: 'grid', placeItems: 'center', zIndex: 100, padding: 24,
      backdropFilter: 'blur(4px)',
    }}>
      <div onClick={(e) => e.stopPropagation()} className="card" style={{
        width: '100%', maxWidth: width, maxHeight: '90vh', overflow: 'auto',
        boxShadow: 'var(--shadow-lg)',
      }}>
        {children}
      </div>
    </div>
  );
};

Object.assign(window, {
  Icon, Brand, Pill, Stepper, SectionHead, Placeholder, Avatar, Receipt, Toggle, Marquee, Modal, usd,
});
