// Print app — renders every screen stacked with page breaks for PDF export.

const PrintApp = () => {
  const f = window.PD.founder;

  // We render every route in sequence. Some screens accept callbacks — we noop them.
  const noop = () => {};
  const goNo = () => {};

  const screens = [
    { id: 'marketing',     label: '01 · Marketing landing',        node: <Marketing onStart={noop}/> },
    { id: 'onboarding',    label: '02 · Phase I onboarding',       node: <Onboarding onComplete={noop} goTo={goNo}/> },
    { id: 'founder',       label: '03 · Founder dashboard',        node: <FounderDash goTo={goNo} residency="e"/> },
    { id: 'entity-select', label: '04 · Entity selection',         node: <EntitySelect onPick={noop} goTo={goNo}/> },
    { id: 'register',      label: '05 · Phase II filing',          node: <EntityRegister entityType="llc" onComplete={noop} goTo={goNo}/> },
    { id: 'compliance',    label: '06 · Phase III compliance',     node: <Compliance onComplete={noop} goTo={goNo} entityName="Gridworks Labs LLC"/> },
    { id: 'dashboard',     label: '07 · Main dashboard',           node: <Dashboard goTo={goNo} entityName="Gridworks Labs LLC" framework="Delaware General Corp Law"/> },
  ];

  return (
    <div className="print-root">
      {screens.map((s, i) => (
        <section className="print-page" key={s.id} data-screen-label={s.label}>
          <div className="print-page-tag">{s.label}</div>
          <div className={s.id === 'marketing' ? 'print-marketing' : 'print-app'}>
            {s.id === 'marketing' ? (
              s.node
            ) : (
              <div className="app" data-mode="app" style={{ minHeight: 'auto' }}>
                <PrintSidebar route={s.id}/>
                <div className="main">
                  <PrintTopBar route={s.id}/>
                  {s.node}
                </div>
              </div>
            )}
          </div>
        </section>
      ))}
    </div>
  );
};

const PrintSidebar = ({ route }) => {
  const f = window.PD.founder;
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">P</div>
        <div>
          <div className="brand-name">Próspera</div>
          <div className="brand-sub">ZEDE · ROATÁN</div>
        </div>
      </div>
      <div className="nav-section">
        <div className="nav-section-title">Workspace</div>
        <NavItem label="Dashboard"  icon="home"     active={route === 'dashboard'}/>
        <NavItem label="Entities"   icon="building" active={route === 'entity-select' || route === 'register'} badge="1"/>
        <NavItem label="Documents"  icon="doc"      badge="8"/>
        <NavItem label="Filings"    icon="calendar" badge="3"/>
        <NavItem label="Billing"    icon="wallet"/>
      </div>
      <div className="nav-section">
        <div className="nav-section-title">Setup</div>
        <NavItem label="Founder onboarding" icon="user"      active={route === 'onboarding' || route === 'founder'}/>
        <NavItem label="Register entity"    icon="briefcase" active={route === 'entity-select'}/>
        <NavItem label="Compliance"         icon="shield"    active={route === 'compliance'}/>
      </div>
      <div style={{ marginTop: 'auto', paddingTop: 24, borderTop: '1px dashed var(--line)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 8 }}>
          <Avatar initials={f.initials} size={32}/>
          <div>
            <div style={{ fontSize: 13, fontWeight: 500 }}>{f.name}</div>
            <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>e-Resident · Active</div>
          </div>
        </div>
      </div>
    </aside>
  );
};

const NavItem = ({ label, icon, active, badge }) => (
  <div className="nav-item" data-active={active ? 'true' : 'false'}>
    <Icon name={icon} size={15} stroke={1.5}/>
    <span>{label}</span>
    {badge && <span className="badge">{badge}</span>}
  </div>
);

const PrintTopBar = ({ route }) => {
  const labels = {
    onboarding: ['Setup', 'Founder onboarding'],
    founder: ['Workspace', 'Founder dashboard'],
    'entity-select': ['Setup', 'Register entity', 'Pick entity type'],
    register: ['Setup', 'Register entity', 'Filing'],
    compliance: ['Setup', 'Compliance'],
    dashboard: ['Workspace', 'Dashboard'],
  };
  const crumbs = labels[route] || [];
  return (
    <div className="topbar">
      <div className="crumbs">
        <span>Próspera</span>
        {crumbs.map((c, i) => (
          <React.Fragment key={i}>
            <span style={{ color: 'var(--ink-4)' }}>/</span>
            {i === crumbs.length - 1 ? <strong>{c}</strong> : <span>{c}</span>}
          </React.Fragment>
        ))}
      </div>
      <div style={{ marginLeft: 'auto' }}>
        <Pill kind="success" dot>RESIDENCY GOOD</Pill>
      </div>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<PrintApp/>);

// Auto-print after fonts + Babel + render settle.
(async () => {
  try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch {}
  await new Promise(r => setTimeout(r, 1200));
  window.print();
})();
