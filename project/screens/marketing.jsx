// Marketing landing — push-it editorial fintech.
// Hero with serif headline, journey timeline, why-prospera, fee transparency.

const Marketing = ({ onStart }) => {
  return (
    <div className="mkt-shell">
      <nav className="mkt-nav">
        <Brand />
        <div className="links">
          <a href="#how">How it works</a>
          <a href="#entities">Entity types</a>
          <a href="#fees">Fees</a>
          <a href="#law">Choose your law</a>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <button className="btn btn-ghost btn-sm">Sign in</button>
          <button className="btn btn-primary btn-sm" onClick={onStart}>Begin incorporation <Icon name="arrow-right" size={14}/></button>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ padding: '88px 56px 72px', maxWidth: 1320, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 80, alignItems: 'center' }}>
          <div>
            <Pill kind="accent" dot style={{ marginBottom: 28 }}>Próspera ZEDE · open for incorporation</Pill>
            <h1 className="h-display" style={{ fontSize: 88, margin: 0 }}>
              Incorporate in the <span className="serif-i">most flexible</span> jurisdiction on Earth.
            </h1>
            <p style={{ fontSize: 18, lineHeight: 1.55, color: 'var(--ink-2)', maxWidth: 560, marginTop: 28 }}>
              Form an entity in Próspera in <span className="mono" style={{ background: 'var(--accent-soft)', padding: '1px 6px', borderRadius: 4 }}>14 days</span> or less.
              Choose any of <span className="mono">36</span> common-law systems to govern your business.
              Operate from anywhere — the platform handles every filing.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 40 }}>
              <button className="btn btn-primary btn-lg" onClick={onStart}>
                Begin incorporation <Icon name="arrow-right" size={16}/>
              </button>
              <button className="btn btn-secondary btn-lg">
                <Icon name="play" size={12}/> Watch the 90-second walkthrough
              </button>
            </div>
            <div style={{ marginTop: 36, display: 'flex', gap: 28, alignItems: 'center', color: 'var(--ink-3)', fontSize: 13 }}>
              <span><span className="mono" style={{ color: 'var(--ink)' }}>2,847</span> active entities</span>
              <span style={{ width: 1, height: 14, background: 'var(--line-2)' }} />
              <span><span className="mono" style={{ color: 'var(--ink)' }}>$8.6B</span> in capital under jurisdiction</span>
              <span style={{ width: 1, height: 14, background: 'var(--line-2)' }} />
              <span><span className="mono" style={{ color: 'var(--ink)' }}>96</span> countries represented</span>
            </div>
          </div>

          {/* Hero visual: passport-style identity card with stamps */}
          <HeroPassport />
        </div>
      </section>

      <Marquee items={[
        'No corporate tax on offshore income',
        'Choose any of 36 governing legal systems',
        'e-Residency from $130/year',
        'Arbitration via Próspera Arbitration Center',
        'Founder-friendly common law',
        'Insured & registered',
      ]}/>

      {/* Journey */}
      <section id="how" style={{ padding: '96px 56px', maxWidth: 1320, margin: '0 auto' }}>
        <SectionHead
          eyebrow="THREE-PHASE JOURNEY"
          title={<>From founder to <span className="serif-i">filed entity</span> in 14 days.</>}
          sub="Próspera separates your personal residency from your business — every entity is its own legal person. Here's the path."
        />
        <Journey onStart={onStart}/>
      </section>

      {/* Why */}
      <section id="law" style={{ padding: '72px 56px 96px', background: 'var(--bg-tint)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <SectionHead
            eyebrow="THE LAW BUFFET"
            title={<>Pick the <span className="serif-i">law</span> that governs your business.</>}
            sub="Most jurisdictions force you into their statutes. In Próspera, you elect which legal framework applies — explicitly, on filing — from 36 vetted systems."
          />
          <LawBuffet />
        </div>
      </section>

      {/* Fees */}
      <section id="fees" style={{ padding: '96px 56px', maxWidth: 1320, margin: '0 auto' }}>
        <SectionHead
          eyebrow="TRANSPARENT FEES"
          title={<>Every cost, on one <span className="serif-i">page</span>.</>}
          sub="No hidden retainers. No mystery line items. Here is what an LLC costs you in year one."
        />
        <FeeTable />
      </section>

      {/* CTA strip */}
      <section style={{ padding: '64px 56px 96px' }}>
        <div style={{
          maxWidth: 1320, margin: '0 auto',
          background: 'var(--ink)', color: 'var(--bg)',
          borderRadius: 'var(--r-2xl)', padding: '64px 56px',
          display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 48, alignItems: 'center',
          backgroundImage: 'radial-gradient(circle at 90% 20%, oklch(0.30 0.04 250) 0%, transparent 40%), radial-gradient(circle at 10% 90%, oklch(0.42 0.085 200 / 0.4) 0%, transparent 50%)',
        }}>
          <div>
            <h2 className="h-display" style={{ fontSize: 56, margin: 0 }}>
              <span style={{ color: 'rgb(255, 255, 255)' }}>Your business,</span> <span className="serif-i" style={{ color: 'oklch(0.85 0.05 200)' }}>recharted.</span>
            </h2>
            <p style={{ fontSize: 17, color: 'oklch(0.85 0.005 250)', maxWidth: 480, marginTop: 20 }}>
              Begin with founder onboarding. You'll sign the Agreement of Coexistence,
              pass KYC, and choose your residency — usually within an afternoon.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <button className="btn btn-lg" style={{ background: 'var(--bg)', color: 'var(--ink)', justifyContent: 'space-between', padding: '18px 22px' }} onClick={onStart}>
              <span>Begin incorporation</span>
              <Icon name="arrow-right" size={18}/>
            </button>
            <button className="btn btn-lg btn-ghost" style={{ color: 'var(--bg)', justifyContent: 'space-between', padding: '18px 22px', border: '1px solid oklch(1 0 0 / 0.15)' }}>
              <span>Talk to an advisor</span>
              <Icon name="arrow-up-right" size={18}/>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--line)', padding: '28px 56px', display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--ink-3)' }}>
        <span>© Próspera ZEDE — Roatán, Honduras</span>
        <span className="mono" style={{ fontSize: 11, letterSpacing: '0.1em' }}>FILED · ARBITRATED · INSURED</span>
      </footer>
    </div>
  );
};

/* ===== Hero passport visual ===== */
const HeroPassport = () => (
  <div style={{ position: 'relative' }}>
    {/* Back card */}
    <div className="card" style={{
      position: 'absolute', top: 24, right: -20, width: 360, height: 460,
      background: 'var(--bg-tint)', transform: 'rotate(4deg)',
      borderRadius: 'var(--r-xl)',
    }} />

    {/* Front passport card */}
    <div className="card" style={{
      position: 'relative', width: 420, padding: 28,
      borderRadius: 'var(--r-xl)', boxShadow: 'var(--shadow-lg)',
      background: 'linear-gradient(165deg, var(--bg-elev) 0%, var(--bg-tint) 100%)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div className="eyebrow" style={{ color: 'var(--accent-ink)' }}>PRÓSPERA · DIGITAL RESIDENT</div>
          <div style={{ fontFamily: 'var(--serif)', fontSize: 30, marginTop: 12, lineHeight: 1.05 }}>Marisol<br/>Castaño</div>
        </div>
        <div className="brand-mark">P</div>
      </div>

      <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: '88px 1fr', gap: 16 }}>
        <div className="placeholder-img" style={{ height: 110, fontSize: 9 }}>PHOTO</div>
        <div style={{ fontSize: 11, color: 'var(--ink-3)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <Row k="ID" v="PR-49281-MX"/>
          <Row k="ISSUED" v="14·MAR·2026"/>
          <Row k="EXPIRES" v="14·MAR·2027"/>
          <Row k="TIER" v="e-RESIDENT"/>
          <Row k="ENTITIES" v="2 ACTIVE"/>
        </div>
      </div>

      <div style={{ marginTop: 22, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <span className="stamp">KYC ✓</span>
        <span className="stamp" style={{ color: 'var(--accent)', transform: 'rotate(2deg)' }}>AOC SIGNED</span>
        <span className="stamp" style={{ color: 'var(--success)', transform: 'rotate(-1deg)' }}>BG CHECK</span>
      </div>

      <div style={{ marginTop: 22, paddingTop: 18, borderTop: '1px dashed var(--line)', display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--mono)', fontSize: 9, letterSpacing: '0.15em', color: 'var(--ink-4)' }}>
        <span>P&lt;HND&lt;CASTANO&lt;&lt;MARISOL&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</span>
        <span>49281MX2026</span>
      </div>
    </div>

    {/* Floating side note */}
    <div className="card card-pad" style={{
      position: 'absolute', bottom: -32, left: -36, width: 240,
      background: 'var(--ink)', color: 'var(--bg)', boxShadow: 'var(--shadow-lg)',
      borderRadius: 'var(--r-lg)', padding: 18, transform: 'rotate(-3deg)',
    }}>
      <div className="eyebrow" style={{ color: 'oklch(0.7 0.05 200)' }}>ENTITY · ATTACHED</div>
      <div style={{ fontFamily: 'var(--serif)', fontSize: 22, marginTop: 6 }}>Gridworks Labs LLC</div>
      <div style={{ fontSize: 11, color: 'oklch(0.7 0.005 250)', marginTop: 8, fontFamily: 'var(--mono)' }}>
        Filed · 22·MAR·2026 · Delaware Common Law
      </div>
    </div>
  </div>
);

const Row = ({ k, v }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
    <span className="mono" style={{ letterSpacing: '0.1em', color: 'var(--ink-4)', fontSize: 9 }}>{k}</span>
    <span className="mono" style={{ color: 'var(--ink)', fontSize: 11 }}>{v}</span>
  </div>
);

/* ===== Journey: 3 phases on a horizontal track ===== */
const Journey = ({ onStart }) => {
  const phases = [
    {
      n: 'I',
      title: 'Found yourself',
      sub: 'Become a digital resident.',
      time: '~30 min',
      cost: '$130/yr',
      bullets: ['Choose e- or physical residency', 'Pass KYC + background check', 'Sign Agreement of Coexistence'],
      icon: 'fingerprint',
    },
    {
      n: 'II',
      title: 'Found your business',
      sub: 'File the entity.',
      time: '5–14 days',
      cost: '$430 + agent fees',
      bullets: ['Pick entity type & governing law', 'Appoint registered agent', 'Sign entity AOC, pay residency'],
      icon: 'building',
    },
    {
      n: 'III',
      title: 'Operate',
      sub: 'Stay compliant, automatically.',
      time: 'Ongoing',
      cost: 'From $260/yr',
      bullets: ['Liability insurance (if onsite)', 'RFSA permit if fintech', 'Annual filings on autopilot'],
      icon: 'compass',
    },
  ];

  return (
    <div style={{ position: 'relative' }}>
      {/* Connecting line */}
      <div style={{ position: 'absolute', top: 64, left: '8%', right: '8%', height: 1, borderTop: '1px dashed var(--line-2)' }} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, position: 'relative' }}>
        {phases.map((p, i) => (
          <div key={i} className="card card-pad" style={{ borderRadius: 'var(--r-xl)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
              <div style={{
                width: 56, height: 56, borderRadius: '50%',
                background: 'var(--bg)', border: '1px solid var(--line-2)',
                display: 'grid', placeItems: 'center',
                fontFamily: 'var(--serif)', fontSize: 26, fontStyle: 'italic',
                color: 'var(--accent-ink)',
              }}>{p.n}</div>
              <Icon name={p.icon} size={22} stroke={1.3}/>
            </div>
            <div className="eyebrow">PHASE {p.n}</div>
            <h3 className="h-display" style={{ fontSize: 30, margin: '4px 0 6px' }}>{p.title}</h3>
            <p style={{ color: 'var(--ink-3)', fontSize: 15, marginTop: 0, marginBottom: 18 }}>{p.sub}</p>

            <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
              <Pill>{p.time}</Pill>
              <Pill kind="accent">{p.cost}</Pill>
            </div>

            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8, color: 'var(--ink-2)', fontSize: 14 }}>
              {p.bullets.map((b, j) => (
                <li key={j} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span style={{ marginTop: 5, width: 4, height: 4, borderRadius: '50%', background: 'var(--accent)', flexShrink: 0 }}/>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 32 }}>
        <button className="btn btn-primary btn-lg" onClick={onStart}>Start Phase I → Founder onboarding <Icon name="arrow-right" size={14}/></button>
      </div>
    </div>
  );
};

/* ===== Law buffet — interactive grid of 36 jurisdictions ===== */
const LawBuffet = () => {
  const [hovered, setHovered] = useState(null);
  const tiles = window.PD.jurisdictions36;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 32, alignItems: 'flex-start' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8 }}>
        {tiles.map((t, i) => (
          <button
            key={i}
            onMouseEnter={() => setHovered(t)}
            onMouseLeave={() => setHovered(null)}
            style={{
              padding: '14px 12px',
              background: hovered === t ? 'var(--ink)' : 'var(--bg-elev)',
              color: hovered === t ? 'var(--bg)' : 'var(--ink-2)',
              border: '1px solid var(--line)',
              borderRadius: 'var(--r-sm)',
              fontSize: 12,
              textAlign: 'left',
              transition: 'all .12s ease',
              fontFamily: 'var(--mono)',
              letterSpacing: '0.02em',
              minHeight: 64,
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              gap: 6,
            }}
          >
            <span style={{ fontSize: 9, letterSpacing: '0.1em', color: hovered === t ? 'oklch(0.7 0.05 200)' : 'var(--ink-4)' }}>{String(i + 1).padStart(2, '0')}</span>
            <span style={{ fontSize: 12, lineHeight: 1.2 }}>{t}</span>
          </button>
        ))}
      </div>

      <div className="card card-pad" style={{ position: 'sticky', top: 80, minHeight: 320 }}>
        <div className="eyebrow">{hovered ? 'SELECTED FRAMEWORK' : 'HOVER A TILE'}</div>
        {hovered ? (
          <>
            <h3 className="h-display" style={{ fontSize: 32, margin: '8px 0 12px' }}>{hovered}</h3>
            <p style={{ color: 'var(--ink-3)', fontSize: 14 }}>
              When you file your entity, this body of law governs disputes, contracts, fiduciary duties,
              and corporate procedure — applied by the Próspera Arbitration Center.
            </p>
            <hr className="hr-dashed"/>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13 }}>
              <Row2 k="Type" v="Common law"/>
              <Row2 k="Track record" v="Mature, well-precedented"/>
              <Row2 k="Best for" v="Software, services, holdings"/>
              <Row2 k="Sample filings" v={Math.floor(Math.random() * 400 + 80)}/>
            </div>
          </>
        ) : (
          <p style={{ color: 'var(--ink-3)', fontSize: 14, marginTop: 14 }}>
            Hover any of the 36 tiles to preview that legal system.
            On filing, you'll explicitly elect one — and switch later by amendment.
          </p>
        )}
      </div>
    </div>
  );
};

const Row2 = ({ k, v }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
    <span style={{ color: 'var(--ink-3)' }}>{k}</span>
    <span style={{ color: 'var(--ink)' }}>{v}</span>
  </div>
);

/* ===== Fee table ===== */
const FeeTable = () => {
  const rows = [
    { p: 'I',   item: 'e-Residency',                kind: 'Annual',  who: 'You',     amt: 130 },
    { p: 'I',   item: 'KYC + background check',     kind: 'One-time',who: 'You',     amt: 0,   note: 'Included' },
    { p: 'I',   item: 'Agreement of Coexistence',   kind: 'One-time',who: 'You',     amt: 0,   note: 'No charge' },
    { p: 'II',  item: 'Articles of Incorporation',  kind: 'One-time',who: 'Entity',  amt: 150 },
    { p: 'II',  item: 'Registered Agent service',   kind: 'Annual',  who: 'Entity',  amt: 150 },
    { p: 'II',  item: 'Entity residency',           kind: 'Annual',  who: 'Entity',  amt: 130 },
    { p: 'III', item: 'Liability insurance',        kind: 'Annual',  who: 'Entity',  amt: 260, note: 'If operating in zone >30 days/yr' },
    { p: 'III', item: 'RFSA fintech permit',        kind: 'One-time',who: 'Entity',  amt: 2500, note: 'Only if regulated' },
  ];

  return (
    <div className="card" style={{ overflow: 'hidden' }}>
      <table className="tbl">
        <thead>
          <tr>
            <th style={{ width: 60 }}>Phase</th>
            <th>Line item</th>
            <th style={{ width: 110 }}>Schedule</th>
            <th style={{ width: 100 }}>Paid by</th>
            <th>Notes</th>
            <th style={{ textAlign: 'right' }}>Amount</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td><span className="serif-i" style={{ color: 'var(--accent-ink)', fontSize: 18 }}>{r.p}</span></td>
              <td style={{ fontWeight: 500 }}>{r.item}</td>
              <td><Pill>{r.kind}</Pill></td>
              <td style={{ color: 'var(--ink-3)' }}>{r.who}</td>
              <td style={{ color: 'var(--ink-3)', fontSize: 13 }}>{r.note || '—'}</td>
              <td style={{ textAlign: 'right' }} className="mono">{r.amt > 0 ? usd(r.amt) : '—'}</td>
            </tr>
          ))}
          <tr style={{ background: 'var(--bg-tint)' }}>
            <td colSpan={5} style={{ fontWeight: 500 }}>Year-one total (typical LLC, no fintech permit)</td>
            <td style={{ textAlign: 'right' }} className="mono" style={{ fontFamily: 'var(--serif)', fontSize: 22, textAlign: 'right' }}>$820</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

window.Marketing = Marketing;
