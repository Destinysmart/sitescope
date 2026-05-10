// App shell — router, sidebar, top bar, demo navigator.

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accentHue": 200,
  "density": "comfortable",
  "displayFont": "Instrument Serif",
  "showDemoJump": true
}/*EDITMODE-END*/;

const App = () => {
  const [route, setRoute] = useState('marketing'); // marketing | onboarding | founder | entity-select | register | compliance | dashboard
  const [residency, setResidency] = useState('e');
  const [entityType, setEntityType] = useState('llc');
  const [entityName, setEntityName] = useState('Gridworks Labs');
  const [entitySuffix, setEntitySuffix] = useState('LLC');
  const [framework, setFramework] = useState('Delaware General Corp Law');

  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Apply tweaks
  useEffect(() => {
    document.documentElement.style.setProperty('--accent',      `oklch(0.42 0.085 ${t.accentHue})`);
    document.documentElement.style.setProperty('--accent-2',    `oklch(0.55 0.10 ${t.accentHue})`);
    document.documentElement.style.setProperty('--accent-soft', `oklch(0.94 0.025 ${t.accentHue})`);
    document.documentElement.style.setProperty('--accent-ink',  `oklch(0.30 0.07 ${t.accentHue})`);
    if (t.displayFont) {
      document.documentElement.style.setProperty('--serif', `'${t.displayFont}', Georgia, serif`);
    }
    document.documentElement.style.setProperty('--page-pad', t.density === 'compact' ? '24px 32px 60px' : '36px 48px 80px');
  }, [t.accentHue, t.displayFont, t.density]);

  /* ----- routing helpers ----- */
  const goTo = (r) => { setRoute(r); window.scrollTo({ top: 0, behavior: 'instant' }); };

  /* ----- sidebar (hidden on marketing) ----- */
  const isApp = route !== 'marketing';

  // Keep entity name in sync with what user typed in the register screen
  const onCompletePhase2 = (data) => {
    setEntityName(data.name);
    setEntitySuffix(data.suffix);
    const f = window.PD.frameworks.find(x => x.id === data.framework);
    if (f) setFramework(f.name);
    goTo('compliance');
  };

  return (
    <>
      <div className="app" data-mode={isApp ? 'app' : 'marketing'} style={isApp ? {} : { gridTemplateColumns: '1fr' }}>
        {isApp && (
          <Sidebar route={route} goTo={goTo} entityName={`${entityName} ${entitySuffix}`}/>
        )}

        <div className="main">
          {isApp && <TopBar route={route} goTo={goTo}/>}

          {route === 'marketing'      && <Marketing onStart={() => goTo('onboarding')}/>}
          {route === 'onboarding'     && <Onboarding goTo={goTo} onComplete={({ residency: r }) => { setResidency(r); goTo('founder'); }}/>}
          {route === 'founder'        && <FounderDash goTo={goTo} residency={residency}/>}
          {route === 'entity-select'  && <EntitySelect goTo={goTo} onPick={(t) => { setEntityType(t); goTo('register'); }}/>}
          {route === 'register'       && <EntityRegister goTo={goTo} entityType={entityType} onComplete={onCompletePhase2}/>}
          {route === 'compliance'     && <Compliance goTo={goTo} onComplete={() => goTo('dashboard')} entityName={`${entityName} ${entitySuffix}`}/>}
          {route === 'dashboard'      && <Dashboard goTo={goTo} entityName={`${entityName} ${entitySuffix}`} framework={framework}/>}
        </div>
      </div>

      {/* Demo jump — lets reviewer hop between screens */}
      {t.showDemoJump && <DemoJump route={route} goTo={goTo}/>}

      {/* Tweaks panel */}
      <TweaksPanel title="Prototype Tweaks">
        <TweakSection title="Theme">
          <TweakColor
            label="Accent"
            value={`oklch(0.42 0.085 ${t.accentHue})`}
            options={[
              ['oklch(0.42 0.085 200)', 'oklch(0.55 0.10 200)', 'oklch(0.94 0.025 200)'],
              ['oklch(0.42 0.085 150)', 'oklch(0.55 0.10 150)', 'oklch(0.94 0.025 150)'],
              ['oklch(0.42 0.085 60)',  'oklch(0.55 0.10 60)',  'oklch(0.94 0.025 60)'],
              ['oklch(0.42 0.085 280)', 'oklch(0.55 0.10 280)', 'oklch(0.94 0.025 280)'],
              ['oklch(0.42 0.085 25)',  'oklch(0.55 0.10 25)',  'oklch(0.94 0.025 25)'],
            ]}
            onChange={(v) => {
              // Map back to hue
              const map = { 200: 'sea', 150: 'forest', 60: 'amber', 280: 'iris', 25: 'clay' };
              const hueMatch = String(v[0]).match(/(\d{1,3})\)?$/);
              if (hueMatch) setTweak('accentHue', parseInt(hueMatch[1]));
            }}
          />
          <TweakSelect
            label="Display font"
            value={t.displayFont}
            options={['Instrument Serif', 'Cormorant Garamond', 'Newsreader', 'Playfair Display']}
            onChange={(v) => setTweak('displayFont', v)}
          />
        </TweakSection>
        <TweakSection title="Layout">
          <TweakRadio
            label="Density"
            value={t.density}
            options={['compact', 'comfortable']}
            onChange={(v) => setTweak('density', v)}
          />
          <TweakToggle
            label="Demo navigator"
            checked={t.showDemoJump}
            onChange={(v) => setTweak('showDemoJump', v)}
          />
        </TweakSection>
        <TweakSection title="Jump to screen">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
            {[
              ['marketing', 'Landing'],
              ['onboarding', 'Phase I'],
              ['founder', 'Founder dash'],
              ['entity-select', 'Entity select'],
              ['register', 'Phase II'],
              ['compliance', 'Phase III'],
              ['dashboard', 'Dashboard'],
            ].map(([id, label]) => (
              <button key={id} className="btn btn-secondary btn-sm" onClick={() => goTo(id)} style={{ background: route === id ? 'var(--ink)' : 'var(--bg-elev)', color: route === id ? 'var(--bg)' : 'var(--ink)' }}>
                {label}
              </button>
            ))}
          </div>
        </TweakSection>
      </TweaksPanel>
    </>
  );
};

/* ===== Sidebar ===== */
const Sidebar = ({ route, goTo, entityName }) => {
  const f = window.PD.founder;
  return (
    <aside className="sidebar">
      <div className="brand" style={{ cursor: 'pointer' }} onClick={() => goTo('marketing')}>
        <div className="brand-mark">P</div>
        <div>
          <div className="brand-name">Próspera</div>
          <div className="brand-sub">ZEDE · ROATÁN</div>
        </div>
      </div>

      <div className="nav-section">
        <div className="nav-section-title">Workspace</div>
        <NavItem label="Dashboard"  icon="home"      active={route === 'dashboard'} onClick={() => goTo('dashboard')}/>
        <NavItem label="Entities"   icon="building"  active={route === 'entity-select' || route === 'register'} badge="1" onClick={() => goTo('dashboard')}/>
        <NavItem label="Documents"  icon="doc"       badge="8"/>
        <NavItem label="Filings"    icon="calendar"  badge="3"/>
        <NavItem label="Billing"    icon="wallet"/>
      </div>

      <div className="nav-section">
        <div className="nav-section-title">Setup</div>
        <NavItem label="Founder onboarding" icon="user"     active={route === 'onboarding' || route === 'founder'} onClick={() => goTo('founder')}/>
        <NavItem label="Register entity"    icon="briefcase" active={route === 'entity-select'} onClick={() => goTo('entity-select')}/>
        <NavItem label="Compliance"         icon="shield"    active={route === 'compliance'} onClick={() => goTo('compliance')}/>
      </div>

      <div className="nav-section">
        <div className="nav-section-title">Help</div>
        <NavItem label="Knowledge base" icon="help"/>
        <NavItem label="Talk to advisor" icon="globe"/>
      </div>

      <div style={{ marginTop: 'auto', paddingTop: 24, borderTop: '1px dashed var(--line)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 8, borderRadius: 8 }}>
          <Avatar initials={f.initials} size={32}/>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{f.name}</div>
            <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>e-Resident · Active</div>
          </div>
        </div>
      </div>
    </aside>
  );
};

const NavItem = ({ label, icon, active, badge, onClick }) => (
  <div className="nav-item" data-active={active ? 'true' : 'false'} onClick={onClick}>
    <Icon name={icon} size={15} stroke={1.5}/>
    <span>{label}</span>
    {badge && <span className="badge">{badge}</span>}
  </div>
);

/* ===== Top bar ===== */
const TopBar = ({ route, goTo }) => {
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
      <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
        <Pill kind="success" dot>RESIDENCY GOOD</Pill>
        <button className="btn btn-ghost btn-sm" onClick={() => goTo('marketing')}>← Marketing</button>
      </div>
    </div>
  );
};

/* ===== Demo navigator ===== */
const DemoJump = ({ route, goTo }) => {
  const order = [
    ['marketing',     'LANDING'],
    ['onboarding',    'P1·KYC'],
    ['founder',       'P1·DASH'],
    ['entity-select', 'PICK'],
    ['register',      'P2·FILE'],
    ['compliance',    'P3·OPS'],
    ['dashboard',     'DASHBOARD'],
  ];
  return (
    <div className="demo-jump">
      <span className="mono" style={{ fontSize: 9, letterSpacing: '0.16em', color: 'oklch(1 0 0 / 0.5)', padding: '0 8px' }}>JUMP</span>
      {order.map(([id, label]) => (
        <button key={id} data-active={route === id ? 'true' : 'false'} onClick={() => goTo(id)}>{label}</button>
      ))}
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
