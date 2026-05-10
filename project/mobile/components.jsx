// Mobile components — RN-styled primitives + screens.

const { useState, useEffect, useRef } = React;

/* ===== Icon (re-uses the same vocabulary) ===== */
const MIcon = ({ name, size = 20, stroke = 1.6, color }) => {
  const props = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: color || 'currentColor', strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (name) {
    case 'arrow-right': return <svg {...props}><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
    case 'arrow-left':  return <svg {...props}><path d="M19 12H5M11 18l-6-6 6-6"/></svg>;
    case 'check': return <svg {...props}><path d="M4 12l5 5L20 6"/></svg>;
    case 'x': return <svg {...props}><path d="M6 6l12 12M18 6 6 18"/></svg>;
    case 'home': return <svg {...props}><path d="M3 11l9-7 9 7v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/></svg>;
    case 'building': return <svg {...props}><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 8h2a2 2 0 0 1 2 2v11M8 7h2M8 11h2M8 15h2"/></svg>;
    case 'doc': return <svg {...props}><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 14h6M9 18h4"/></svg>;
    case 'shield': return <svg {...props}><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/></svg>;
    case 'compass': return <svg {...props}><circle cx="12" cy="12" r="9"/><path d="m15 9-2 6-4 2 2-6z"/></svg>;
    case 'user': return <svg {...props}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/></svg>;
    case 'fingerprint': return <svg {...props}><path d="M5 13a7 7 0 0 1 14-1M8 18a6 6 0 0 1 1-9 5 5 0 0 1 8 4M11 21a8 8 0 0 1 .5-9M14 21c-1-2-1-5 0-7"/></svg>;
    case 'upload': return <svg {...props}><path d="M12 4v12M7 9l5-5 5 5M5 20h14"/></svg>;
    case 'pen': return <svg {...props}><path d="m4 20 4-1L20 7l-3-3L5 16l-1 4ZM14 6l3 3"/></svg>;
    case 'lock': return <svg {...props}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>;
    case 'bell': return <svg {...props}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9ZM10 21a2 2 0 0 0 4 0"/></svg>;
    case 'calendar': return <svg {...props}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>;
    case 'wallet': return <svg {...props}><path d="M3 7a2 2 0 0 1 2-2h14v4M3 7v11a2 2 0 0 0 2 2h14V11H5a2 2 0 0 1-2-2"/><circle cx="16" cy="14.5" r="1.2" fill="currentColor"/></svg>;
    case 'chart': return <svg {...props}><path d="M4 20V8M10 20v-6M16 20v-9M22 20H2"/></svg>;
    case 'plus': return <svg {...props}><path d="M12 5v14M5 12h14"/></svg>;
    case 'sparkle': return <svg {...props}><path d="M12 3v6M12 15v6M3 12h6M15 12h6"/></svg>;
    case 'search': return <svg {...props}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>;
    case 'menu': return <svg {...props}><path d="M4 6h16M4 12h16M4 18h16"/></svg>;
    case 'briefcase': return <svg {...props}><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/></svg>;
    case 'globe': return <svg {...props}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>;
    case 'play': return <svg {...props}><path d="M6 4l14 8-14 8z" fill="currentColor"/></svg>;
    case 'chevron-right': return <svg {...props}><path d="m9 6 6 6-6 6"/></svg>;
    default: return null;
  }
};

const usd = (n) => '$' + n.toLocaleString('en-US');

const MPill = ({ children, kind = '', dot = false, style = {} }) => (
  <span className={`m-pill ${kind} ${dot ? 'dot' : ''}`} style={style}>{children}</span>
);

/* ===== Step dots indicator ===== */
const StepDots = ({ count, current }) => (
  <div className="step-dots">
    {Array.from({ length: count }).map((_, i) => (
      <span key={i} className="dot" data-state={i < current ? 'done' : i === current ? 'active' : ''}/>
    ))}
  </div>
);

/* ===== Header ===== */
const MHeader = ({ title, onBack, right }) => (
  <div className="mobile-header">
    {onBack ? (
      <button className="back-btn Pressable" onClick={onBack}><MIcon name="arrow-left" size={18}/></button>
    ) : <div style={{ width: 36 }}/>}
    <h1>{title}</h1>
    {right || <div style={{ width: 36 }}/>}
  </div>
);

/* ===== Tab bar ===== */
const TabBar = ({ active, onChange }) => {
  const tabs = [
    { id: 'home',    label: 'Home',     icon: 'home' },
    { id: 'entity',  label: 'Entities', icon: 'building' },
    { id: 'docs',    label: 'Docs',     icon: 'doc' },
    { id: 'compl',   label: 'Compli.',  icon: 'shield' },
    { id: 'me',      label: 'Me',       icon: 'user' },
  ];
  return (
    <div className="tabbar">
      {tabs.map(t => (
        <button key={t.id} className="tab-item Pressable" data-active={active === t.id ? 'true' : 'false'} onClick={() => onChange(t.id)}>
          <MIcon name={t.icon} size={20} stroke={active === t.id ? 2 : 1.5}/>
          <span className="tab-label">{t.label}</span>
        </button>
      ))}
    </div>
  );
};

Object.assign(window, { MIcon, MPill, MHeader, TabBar, StepDots, usd });
