// Mobile app shell — routes through screens, wrapped in iOS frame.

const MApp = () => {
  const [route, setRoute] = useState('welcome');
  const [residency, setResidency] = useState('e');
  const [entityType, setEntityType] = useState('llc');
  const [entityName, setEntityName] = useState('Gridworks Labs');
  const [framework, setFramework] = useState('Delaware General Corp Law');

  const goTo = (r) => setRoute(r);

  const screen = (() => {
    switch (route) {
      case 'welcome':
        return <MWelcome onStart={() => goTo('onboarding')} onSignIn={() => goTo('dashboard')}/>;
      case 'onboarding':
        return <MOnboarding onBack={() => goTo('welcome')} onComplete={({ residency: r }) => { setResidency(r); goTo('founder-success'); }}/>;
      case 'founder-success':
        return <MFounderSuccess onContinue={() => goTo('entity-select')}/>;
      case 'entity-select':
        return <MEntitySelect onBack={() => goTo('dashboard')} onPick={(t) => { setEntityType(t); goTo('register'); }}/>;
      case 'register':
        return <MEntityRegister entityType={entityType} onBack={() => goTo('entity-select')} onComplete={({ name }) => { setEntityName(name); goTo('compliance'); }}/>;
      case 'compliance':
        return <MCompliance onBack={() => goTo('register')} onComplete={() => goTo('dashboard')} entityName={`${entityName} LLC`}/>;
      case 'dashboard':
        return <MDashboard goTo={goTo} entityName={`${entityName} LLC`} framework={framework}/>;
      default: return null;
    }
  })();

  return (
    <div className="stage">
      <div className="stage-info">
        <strong style={{ fontFamily: 'var(--serif)', fontSize: 14, color: 'var(--ink)' }}>Próspera Mobile</strong>
        <span>React Native styled · iPhone 15 Pro</span>
        <span style={{ color: 'var(--ink-3)', fontSize: 11 }}>Drag the navigator to jump screens</span>
      </div>

      <IOSFrame>
        {screen}
      </IOSFrame>

      <DemoNav route={route} goTo={goTo}/>
    </div>
  );
};

/* ===== Founder success interstitial ===== */
const MFounderSuccess = ({ onContinue }) => {
  const f = window.PD.founder;
  return (
    <div className="mobile-screen" style={{
      background: 'linear-gradient(165deg, oklch(0.985 0.006 85) 0%, oklch(0.94 0.025 200) 100%)',
    }}>
      <div className="ScrollView" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="px" style={{ paddingTop: 40, paddingBottom: 24, textAlign: 'center' }}>
          <div style={{ fontSize: 44, marginBottom: 8 }}>🌴</div>
          <div className="eyebrow">PHASE I COMPLETE</div>
          <h1 className="h-display" style={{ fontSize: 40, margin: '8px 0 0', textAlign: 'center' }}>
            Welcome, <span className="serif-i">Marisol.</span>
          </h1>
          <p style={{ color: 'var(--ink-2)', fontSize: 14, marginTop: 12 }}>
            Your residency is active. You can now register entities under your name.
          </p>
        </div>

        <div className="px" style={{ paddingBottom: 24 }}>
          <div className="m-card" style={{ padding: 20 }}>
            <div className="eyebrow" style={{ color: 'var(--accent-ink)' }}>DIGITAL RESIDENT</div>
            <div className="h-display" style={{ fontSize: 26, marginTop: 8, lineHeight: 1.05 }}>{f.name}</div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 4 }}>PR-49281-MX</div>
            <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 11 }}>
              {[['ISSUED','14·MAR·26'],['EXPIRES','14·MAR·27'],['STANDING','GOOD'],['ENTITIES','0']].map(([k,v])=>(
                <div key={k}>
                  <div className="mono" style={{ fontSize: 8, letterSpacing: '0.16em', color: 'var(--ink-4)' }}>{k}</div>
                  <div className="mono" style={{ color: 'var(--ink)' }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 14, display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
              <span className="m-stamp">KYC ✓</span>
              <span className="m-stamp" style={{ color: 'var(--accent)' }}>AOC</span>
              <span className="m-stamp" style={{ color: 'var(--success)' }}>BG ✓</span>
              <span className="m-stamp" style={{ color: 'var(--ink-3)' }}>FEE PAID</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px" style={{ padding: '14px 20px 24px', borderTop: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
        <button className="m-btn m-btn-primary Pressable" onClick={onContinue}>
          Register your first entity <MIcon name="arrow-right" size={16}/>
        </button>
      </div>
    </div>
  );
};

/* ===== Demo nav ===== */
const DemoNav = ({ route, goTo }) => {
  const order = [
    ['welcome', 'WELCOME'],
    ['onboarding', 'P1·KYC'],
    ['founder-success', 'P1·DONE'],
    ['entity-select', 'PICK'],
    ['register', 'P2·FILE'],
    ['compliance', 'P3·OPS'],
    ['dashboard', 'DASH'],
  ];
  return (
    <div className="demo-nav">
      {order.map(([id, label]) => (
        <button key={id} data-active={route === id ? 'true' : 'false'} onClick={() => goTo(id)}>{label}</button>
      ))}
    </div>
  );
};

/* ===== iOS frame wrapper ===== */
/* The starter component exposes <IOSFrame>. Make sure the children fill it. */

ReactDOM.createRoot(document.getElementById('root')).render(<MApp/>);
