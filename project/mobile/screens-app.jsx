// Entity selection + registration + dashboard for mobile.

const MEntitySelect = ({ onPick, onBack }) => {
  const [selected, setSelected] = useState('llc');
  const E = window.PD.entities;
  const sel = E.find(e => e.id === selected);

  return (
    <div className="mobile-screen">
      <MHeader title="Pick entity type" onBack={onBack}/>

      <div className="ScrollView">
        <div className="section-h" style={{ paddingTop: 14 }}>
          <div className="eyebrow">PHASE II · FILING</div>
          <h2>The vessel for <span className="serif-i">your business.</span></h2>
          <p>Each carries different governance and tax treatment.</p>
        </div>

        <div className="px" style={{ paddingTop: 16, paddingBottom: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {E.map(e => (
              <button
                key={e.id}
                className="select-card Pressable"
                data-active={selected === e.id ? 'true' : 'false'}
                onClick={() => setSelected(e.id)}
                style={{ padding: 14 }}
              >
                <div className="eyebrow" style={{ color: selected === e.id ? 'oklch(0.75 0.05 200)' : 'var(--ink-3)' }}>{e.short}</div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 18, lineHeight: 1.1, marginTop: 8 }}>{e.name}</div>
                <div style={{ fontSize: 11, color: selected === e.id ? 'oklch(0.78 0.005 250)' : 'var(--ink-3)', marginTop: 6, fontStyle: 'italic', fontFamily: 'var(--serif)' }}>{e.tagline}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="px" style={{ paddingBottom: 24 }}>
          <div className="m-card" style={{ padding: 20 }}>
            <div className="eyebrow" style={{ color: 'var(--accent-ink)' }}>SELECTED</div>
            <div className="h-display" style={{ fontSize: 26, marginTop: 6 }}>{sel.name}</div>
            <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', color: 'var(--ink-3)', fontSize: 14, marginTop: 4 }}>{sel.tagline}</div>

            <div style={{ display: 'flex', gap: 6, marginTop: 14, flexWrap: 'wrap' }}>
              <MPill kind="accent">{sel.timeline}</MPill>
              <MPill>{usd(sel.filingFee)} filing</MPill>
              <MPill>{sel.members}</MPill>
            </div>

            <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13 }}>
              {[
                ['Best for', sel.idealFor],
                ['Governance', sel.governance],
                ['Taxation', sel.taxation],
                ['Default law', sel.defaultLaw],
              ].map(([k,v])=>(
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, paddingBottom: 8, borderBottom: '1px dashed var(--line)' }}>
                  <span className="eyebrow">{k}</span>
                  <span style={{ textAlign: 'right' }}>{v}</span>
                </div>
              ))}
            </div>

            <div className="eyebrow" style={{ marginTop: 16 }}>REQUIRED DOCS</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '8px 0 0', display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: 'var(--ink-2)' }}>
              {sel.docs.map((d,i)=>(
                <li key={i} style={{ display: 'flex', gap: 8 }}>
                  <MIcon name="doc" size={13} color="var(--ink-3)"/> {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="px" style={{ padding: '14px 20px 24px', borderTop: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
        <button className="m-btn m-btn-primary Pressable" onClick={() => onPick(sel.id)}>
          File a {sel.short} <MIcon name="arrow-right" size={16}/>
        </button>
      </div>
    </div>
  );
};

/* ===== Phase II — file (compressed mobile flow) ===== */
const MEntityRegister = ({ entityType, onComplete, onBack }) => {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('Gridworks Labs');
  const [framework, setFramework] = useState('us-de');
  const [agentMode, setAgentMode] = useState('service');
  const [signed, setSigned] = useState(false);

  const E = window.PD.entities.find(e => e.id === entityType) || window.PD.entities[0];
  const F = window.PD.frameworks;
  const titles = ['Name & purpose', 'Governing law', 'Registered agent', 'File entity'];
  const canAdvance = (step === 0 && name) || step === 1 || step === 2 || (step === 3 && signed);

  return (
    <div className="mobile-screen">
      <MHeader title={`Phase II · ${step + 1}/4`} onBack={() => step > 0 ? setStep(step - 1) : onBack()}/>
      <div style={{ padding: '12px 20px 0' }}>
        <StepDots count={4} current={step}/>
      </div>

      <div className="ScrollView" key={step}>
        <div className="section-h fade-up" style={{ paddingTop: 18 }}>
          <div className="eyebrow">{E.name.toUpperCase()}</div>
          <h2>{titles[step]}</h2>
        </div>

        <div className="px" style={{ paddingTop: 16, paddingBottom: 20 }}>
          {step === 0 && (
            <div className="gap-16">
              <div>
                <div className="m-field-label">Entity name</div>
                <div style={{ position: 'relative' }}>
                  <input className="m-input" value={name} onChange={(e) => setName(e.target.value)}/>
                  <span style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)' }}>
                    <MPill kind="success" dot>OK</MPill>
                  </span>
                </div>
              </div>
              <div>
                <div className="m-field-label">Suffix</div>
                <select className="m-select" defaultValue={E.short === 'LLC' ? 'LLC' : E.short}>
                  <option>{E.short === 'LLC' ? 'LLC' : E.short === 'Corp' ? 'Inc.' : E.short === 'Fund' ? 'L.P.' : 'Foundation'}</option>
                </select>
              </div>
              <div>
                <div className="m-field-label">Purpose statement</div>
                <textarea className="m-input" rows={3} defaultValue="Software development and licensing of grid optimization tools."/>
              </div>
              <div>
                <div className="m-field-label">Fiscal year end</div>
                <select className="m-select" defaultValue="dec"><option value="dec">31 December</option><option>31 March</option></select>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="gap-12">
              <p style={{ fontSize: 13, color: 'var(--ink-3)', margin: 0 }}>
                Choose which legal system governs this entity. Searchable; 36 options.
              </p>
              <div style={{ position: 'relative' }}>
                <input className="m-input" placeholder="Search jurisdictions" style={{ paddingLeft: 38 }}/>
                <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-3)' }}>
                  <MIcon name="search" size={14}/>
                </span>
              </div>
              <div className="gap-8" style={{ maxHeight: 'unset' }}>
                {F.slice(0, 8).map(f => (
                  <button
                    key={f.id}
                    className="Pressable"
                    onClick={() => setFramework(f.id)}
                    style={{
                      padding: 14, textAlign: 'left',
                      border: '1px solid ' + (framework === f.id ? 'var(--ink)' : 'var(--line)'),
                      background: framework === f.id ? 'var(--bg-tint)' : 'var(--bg-elev)',
                      borderRadius: 10,
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8,
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 14, fontWeight: framework === f.id ? 500 : 400 }}>{f.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>{f.region} · {f.tag}</div>
                    </div>
                    {f.popular && <MPill kind="accent">POPULAR</MPill>}
                    {framework === f.id && <MIcon name="check" size={16} stroke={2.5}/>}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="gap-12">
              {[
                { id: 'service', t: 'Próspera Agent Service', s: 'We accept and digitize all mail.', tag: '$150/yr', bullets: ['Same-day digital delivery', 'Compliance reminders', 'Document storage'] },
                { id: 'self', t: 'Designate your own', s: 'You or someone in-zone.', bullets: ['Must reside in Próspera', 'You arrange mail', 'No annual fee'] },
              ].map(o => (
                <button key={o.id} className="select-card Pressable" data-active={agentMode === o.id ? 'true' : 'false'} onClick={() => setAgentMode(o.id)}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div style={{ fontFamily: 'var(--serif)', fontSize: 20 }}>{o.t}</div>
                    {o.tag && <MPill kind="accent">{o.tag}</MPill>}
                  </div>
                  <div style={{ fontSize: 13, color: agentMode === o.id ? 'oklch(0.78 0.005 250)' : 'var(--ink-3)', marginTop: 4 }}>{o.s}</div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '12px 0 0', display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
                    {o.bullets.map((b,i)=>(
                      <li key={i} style={{ display: 'flex', gap: 8, alignItems: 'center', color: agentMode === o.id ? 'oklch(0.85 0.005 250)' : 'var(--ink-2)' }}>
                        <MIcon name="check" size={13} stroke={2.5}/>{b}
                      </li>
                    ))}
                  </ul>
                </button>
              ))}
            </div>
          )}

          {step === 3 && (
            <div className="gap-16">
              <div className="m-card flat" style={{ textAlign: 'center', padding: 24 }}>
                <div className="eyebrow">YOUR ENTITY</div>
                <div className="h-display" style={{ fontSize: 28, margin: '10px 0' }}>{name} LLC</div>
                <div className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>PR-E-49281-08 · 22·MAR·2026</div>
                <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
                  <div>✓ Articles drafted</div>
                  <div>✓ Agent appointed</div>
                  <div>✓ Residency fee escrowed</div>
                </div>
              </div>

              {!signed ? (
                <button className="m-btn m-btn-accent Pressable" onClick={() => setSigned(true)}>
                  <MIcon name="pen" size={14}/> Sign on behalf of {name}
                </button>
              ) : (
                <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <span className="m-stamp" style={{ color: 'var(--gold)' }}>FILED</span>
                  <span className="m-stamp" style={{ color: 'var(--accent)' }}>AOC ✓</span>
                  <span className="m-stamp" style={{ color: 'var(--success)' }}>RESIDENT</span>
                </div>
              )}

              {/* Receipt */}
              <div className="m-card">
                <div className="eyebrow" style={{ marginBottom: 10 }}>YEAR-ONE COST</div>
                {[
                  ['Filing fee', 150],
                  ['Registered agent', agentMode === 'service' ? 150 : 0],
                  ['Entity residency', 130],
                ].map(([k,v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 13, color: 'var(--ink-2)' }}>
                    <span>{k}</span>
                    <span className="mono">{v ? usd(v) : '—'}</span>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderTop: '1px solid var(--ink)', paddingTop: 10, marginTop: 6 }}>
                  <span style={{ fontFamily: 'var(--serif)', fontSize: 14, color: 'var(--ink-3)' }}>Total year one</span>
                  <span style={{ fontFamily: 'var(--serif)', fontSize: 24 }}>{usd(150 + 130 + (agentMode === 'service' ? 150 : 0))}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="px" style={{ padding: '14px 20px 24px', borderTop: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
        <button
          className="m-btn m-btn-primary Pressable"
          style={canAdvance ? {} : { opacity: 0.4, pointerEvents: 'none' }}
          onClick={() => step < 3 ? setStep(step + 1) : onComplete({ name })}
        >
          {step === 3 ? 'File entity' : 'Continue'} <MIcon name="arrow-right" size={16}/>
        </button>
      </div>
    </div>
  );
};

/* ===== Compliance (mobile) ===== */
const MCompliance = ({ onComplete, onBack, entityName }) => {
  const [onsiteDays, setOnsiteDays] = useState(45);
  const [needsRFSA, setNeedsRFSA] = useState(false);
  const required = onsiteDays > 30;

  return (
    <div className="mobile-screen">
      <MHeader title="Phase III · Compliance" onBack={onBack}/>
      <div className="ScrollView">
        <div className="section-h" style={{ paddingTop: 14 }}>
          <div className="eyebrow">SET UP THE GUARDRAILS</div>
          <h2>Two questions for <span className="serif-i">{entityName}</span>.</h2>
          <p>Insurance and regulated-money status decide ongoing compliance.</p>
        </div>

        <div className="px" style={{ paddingTop: 16, paddingBottom: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Insurance */}
          <div className="m-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div className="eyebrow">REQUIREMENT 01</div>
                <div className="h-display" style={{ fontSize: 22, margin: '6px 0 4px' }}>Liability insurance</div>
              </div>
              {required ? <MPill kind="warn" dot>REQUIRED</MPill> : <MPill>OPTIONAL</MPill>}
            </div>
            <p style={{ fontSize: 13, color: 'var(--ink-3)', margin: '8px 0 14px' }}>
              Required for entities operating in-zone &gt;30 days/yr. $260/yr.
            </p>

            <div className="m-card flat" style={{ padding: 14 }}>
              <div className="m-field-label">Days/year operating in zone</div>
              <input type="range" min="0" max="365" value={onsiteDays} onChange={(e) => setOnsiteDays(parseInt(e.target.value))} style={{ width: '100%' }}/>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--ink-4)', fontFamily: 'var(--mono)' }}>
                <span>0</span><span>30 (THRESHOLD)</span><span>365</span>
              </div>
              <div style={{ textAlign: 'center', marginTop: 8, fontFamily: 'var(--serif)', fontSize: 22 }}>
                {onsiteDays} <span style={{ fontSize: 12, color: 'var(--ink-3)' }}>days</span>
              </div>
            </div>

            <div style={{ marginTop: 12, padding: 12, borderRadius: 10, background: required ? 'var(--gold-soft)' : 'var(--bg-tint)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>Allianz Caribbean</div>
                <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>$1M coverage</div>
              </div>
              <div className="mono" style={{ fontSize: 16, fontFamily: 'var(--serif)' }}>$260<span style={{ fontSize: 10, color: 'var(--ink-3)' }}>/yr</span></div>
            </div>
          </div>

          {/* RFSA */}
          <div className="m-card">
            <div className="eyebrow">REQUIREMENT 02</div>
            <div className="h-display" style={{ fontSize: 22, margin: '6px 0 4px' }}>RFSA fintech permit</div>
            <p style={{ fontSize: 13, color: 'var(--ink-3)', margin: '8px 0 14px' }}>
              Only if your app handles regulated money.
            </p>
            <div className="gap-8">
              {[
                'Custody of customer funds',
                'Payment processing',
                'Lending or credit',
                'Securities issuance',
                'Crypto exchange',
                'None of the above',
              ].map((opt, i) => (
                <label key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, background: 'var(--bg-tint)', borderRadius: 10, cursor: 'pointer' }}>
                  <input type="checkbox" defaultChecked={i === 5} onChange={(e) => i !== 5 && setNeedsRFSA(e.target.checked)} style={{ accentColor: 'var(--accent)' }}/>
                  <span style={{ fontSize: 13 }}>{opt}</span>
                </label>
              ))}
            </div>

            {needsRFSA && (
              <div style={{ marginTop: 12, padding: 14, background: 'var(--warn-soft)', border: '1px solid oklch(0.85 0.05 60)', borderRadius: 10 }}>
                <div className="eyebrow" style={{ color: 'oklch(0.40 0.10 60)' }}>RFSA TRIGGERED</div>
                <p style={{ fontSize: 12, color: 'var(--ink-2)', margin: '6px 0 0' }}>
                  Application $2,500 + capital requirements. 6–10 weeks.
                </p>
              </div>
            )}
          </div>

          {/* Filing calendar */}
          <div className="m-card">
            <div className="eyebrow">ANNUAL CALENDAR</div>
            <div className="h-display" style={{ fontSize: 20, margin: '6px 0 12px' }}>Auto-filed by Próspera</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {[
                { d: '15 JAN', t: 'Annual report' },
                { d: '31 MAR', t: 'Tax disclosure' },
                { d: '30 JUN', t: 'Insurance' },
                { d: '30 SEP', t: 'AOC renewal' },
              ].map((f,i)=>(
                <div key={i} style={{ padding: 12, background: 'var(--bg-tint)', borderRadius: 10 }}>
                  <div className="mono" style={{ fontSize: 10, color: 'var(--accent-ink)', letterSpacing: '0.1em' }}>{f.d}</div>
                  <div style={{ fontSize: 13, fontWeight: 500, marginTop: 4 }}>{f.t}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="px" style={{ padding: '14px 20px 24px', borderTop: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
        <button className="m-btn m-btn-primary Pressable" onClick={onComplete}>
          Activate &amp; go to dashboard <MIcon name="arrow-right" size={16}/>
        </button>
      </div>
    </div>
  );
};

/* ===== Dashboard (mobile, with tabs) ===== */
const MDashboard = ({ goTo, entityName, framework }) => {
  const [tab, setTab] = useState('home');
  const f = window.PD.founder;

  return (
    <div className="mobile-screen">
      <div className="mobile-header" style={{ paddingTop: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--ink)', color: 'var(--bg)', display: 'grid', placeItems: 'center', fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 16 }}>{f.initials}</div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 500 }}>{f.name.split(' ')[0]}</div>
            <div className="mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.08em' }}>e-RESIDENT · GOOD STANDING</div>
          </div>
        </div>
        <button className="back-btn Pressable"><MIcon name="bell" size={18}/></button>
      </div>

      <div className="ScrollView">
        {tab === 'home' && <HomeTab goTo={goTo} entityName={entityName} framework={framework}/>}
        {tab === 'entity' && <EntityTab goTo={goTo} entityName={entityName} framework={framework}/>}
        {tab === 'docs' && <DocsTab/>}
        {tab === 'compl' && <ComplTab goTo={goTo}/>}
        {tab === 'me' && <MeTab goTo={goTo}/>}
      </div>

      <TabBar active={tab} onChange={setTab}/>
    </div>
  );
};

const HomeTab = ({ goTo, entityName, framework }) => {
  const f = window.PD.founder;
  return (
    <div>
      <div className="px" style={{ paddingTop: 14, paddingBottom: 16 }}>
        <div className="eyebrow">DASHBOARD</div>
        <h1 className="h-display" style={{ fontSize: 32, margin: '6px 0 0' }}>
          Everything is in <span className="serif-i">good standing.</span>
        </h1>
      </div>

      {/* KPI chips */}
      <div className="px" style={{ paddingBottom: 16 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
          {[
            { e: 'NEXT FILING', v: '14d', s: 'Annual report' },
            { e: 'ANNUAL BURN', v: '$670', s: 'Founder + entity' },
            { e: 'ENTITIES', v: '1', s: 'Active' },
            { e: 'RESIDENCY', v: 'GOOD', s: 'Renews 14·MAR·27' },
          ].map((k,i)=>(
            <div key={i} className="m-card" style={{ padding: 14 }}>
              <div className="eyebrow">{k.e}</div>
              <div className="h-display" style={{ fontSize: 24, marginTop: 4 }}>{k.v}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>{k.s}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Entity card */}
      <div className="px" style={{ paddingBottom: 16 }}>
        <div className="m-card" style={{
          padding: 0, overflow: 'hidden',
        }}>
          <div style={{
            background: 'var(--ink)', color: 'var(--bg)',
            padding: 16,
            backgroundImage: 'radial-gradient(circle at 90% 100%, oklch(0.42 0.085 200 / 0.4) 0%, transparent 50%)',
          }}>
            <div className="eyebrow" style={{ color: 'oklch(0.7 0.05 200)' }}>ENTITY · LLC</div>
            <div className="h-display" style={{ fontSize: 22, marginTop: 8, lineHeight: 1.1 }}>{entityName}</div>
            <div className="mono" style={{ fontSize: 10, color: 'oklch(0.7 0.005 250)', marginTop: 12, letterSpacing: '0.06em' }}>
              PR-E-49281-08 · Filed 22·MAR·26
            </div>
            <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, fontSize: 11 }}>
              {[['LAW', framework],['AGENT','Próspera Service'],['INSURED','$1M / Allianz'],['STANDING','Good']].map(([k,v])=>(
                <div key={k}>
                  <div className="mono" style={{ fontSize: 8, letterSpacing: '0.16em', color: 'oklch(0.7 0.005 250)' }}>{k}</div>
                  <div style={{ marginTop: 2 }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ padding: 14, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <MPill kind="success" dot>ACTIVE</MPill>
            <MPill kind="accent">{framework}</MPill>
            <MPill>1 member</MPill>
          </div>
        </div>
      </div>

      {/* Reminders */}
      <div className="px" style={{ paddingBottom: 16 }}>
        <div className="eyebrow" style={{ marginBottom: 8 }}>REMINDERS</div>
        <div className="m-card" style={{ padding: '4px 14px' }}>
          {[
            { i: 'calendar', t: 'Annual report due in 14 days', s: 'Auto-prepared. Tap to confirm.', warn: true },
            { i: 'shield', t: 'Insurance binder activates 22·MAR', s: 'Allianz · paid' },
            { i: 'pen', t: 'Co-founder invitation pending', s: 'alex@gridworks.io · 2 days ago' },
          ].map((r,i)=>(
            <div key={i} className="list-row">
              <div className="icon-bubble" style={{ background: r.warn ? 'var(--warn-soft)' : 'var(--bg-tint)' }}>
                <MIcon name={r.i} size={16}/>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{r.t}</div>
                <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>{r.s}</div>
              </div>
              <MIcon name="chevron-right" size={14} color="var(--ink-3)"/>
            </div>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div className="px" style={{ paddingBottom: 24 }}>
        <div className="eyebrow" style={{ marginBottom: 8 }}>QUICK ACTIONS</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {[
            { i: 'plus', t: 'New entity', go: 'entity-select' },
            { i: 'doc', t: 'Documents (8)' },
            { i: 'briefcase', t: 'Add member' },
            { i: 'wallet', t: 'Issue invoice' },
          ].map((a,i)=>(
            <button key={i} className="m-card Pressable" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start' }} onClick={() => a.go && goTo(a.go)}>
              <MIcon name={a.i} size={18} color="var(--accent)"/>
              <span style={{ fontSize: 13, fontWeight: 500 }}>{a.t}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const EntityTab = ({ goTo, entityName, framework }) => (
  <div>
    <div className="px" style={{ paddingTop: 14, paddingBottom: 16 }}>
      <div className="eyebrow">YOUR ENTITIES</div>
      <h2 className="h-display" style={{ fontSize: 28, margin: '6px 0 0' }}>1 active</h2>
    </div>

    <div className="px" style={{ paddingBottom: 16 }}>
      <div className="m-card">
        <div className="h-display" style={{ fontSize: 22, marginBottom: 4 }}>{entityName}</div>
        <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>Software dev & licensing · 1 member</div>
        <div style={{ display: 'flex', gap: 6, marginTop: 12, flexWrap: 'wrap' }}>
          <MPill kind="success" dot>ACTIVE</MPill>
          <MPill kind="accent">{framework}</MPill>
        </div>
        <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <button className="m-btn m-btn-secondary m-btn-sm Pressable">Documents</button>
          <button className="m-btn m-btn-secondary m-btn-sm Pressable">Amend</button>
        </div>
      </div>
    </div>

    <div className="px" style={{ paddingBottom: 24 }}>
      <button className="m-card Pressable" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderStyle: 'dashed' }} onClick={() => goTo('entity-select')}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <MIcon name="plus" size={16}/>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: 14, fontWeight: 500 }}>Register another entity</div>
            <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>From $410/yr</div>
          </div>
        </div>
        <MIcon name="chevron-right" size={14} color="var(--ink-3)"/>
      </button>
    </div>
  </div>
);

const DocsTab = () => (
  <div>
    <div className="px" style={{ paddingTop: 14, paddingBottom: 16 }}>
      <div className="eyebrow">DOCUMENT VAULT</div>
      <h2 className="h-display" style={{ fontSize: 28, margin: '6px 0 0' }}>8 sealed</h2>
    </div>
    <div className="px">
      <div className="m-card" style={{ padding: '4px 14px' }}>
        {[
          ['Articles of Organization','22·MAR·26','Entity'],
          ['Operating Agreement','22·MAR·26','Entity'],
          ['Entity AOC','22·MAR·26','Entity'],
          ['Registered Agent','22·MAR·26','Entity'],
          ['Insurance Binder','23·MAR·26','Entity'],
          ['Founder AOC','14·MAR·26','Founder'],
          ['KYC Token','14·MAR·26','Founder'],
          ['Background Check','14·MAR·26','Founder'],
        ].map((r,i)=>(
          <div key={i} className="list-row">
            <div className="icon-bubble"><MIcon name="doc" size={16}/></div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 500 }}>{r[0]}</div>
              <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)' }}>{r[1]} · {r[2]}</div>
            </div>
            <MIcon name="chevron-right" size={14} color="var(--ink-3)"/>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const ComplTab = ({ goTo }) => (
  <div>
    <div className="px" style={{ paddingTop: 14, paddingBottom: 16 }}>
      <div className="eyebrow">COMPLIANCE</div>
      <h2 className="h-display" style={{ fontSize: 28, margin: '6px 0 0' }}>Upcoming · 12 mo</h2>
    </div>
    <div className="px" style={{ paddingBottom: 24 }}>
      <div className="m-card" style={{ padding: '4px 14px' }}>
        {[
          { d: '15·JAN·26', t: 'Annual report', s: 'in 14 days', state: 'next' },
          { d: '14·MAR·26', t: 'Founder renewal', s: 'in 72 days', state: 'auto' },
          { d: '31·MAR·26', t: 'Tax disclosure', s: 'in 89 days', state: 'auto' },
          { d: '30·JUN·26', t: 'Insurance', s: 'in 180 days', state: 'auto' },
          { d: '30·SEP·26', t: 'AOC renewal', s: 'in 272 days', state: 'auto' },
        ].map((f,i) => (
          <div key={i} className="list-row">
            <div style={{
              width: 38, height: 38, borderRadius: 10,
              background: f.state === 'next' ? 'var(--accent-soft)' : 'var(--bg-tint)',
              border: f.state === 'next' ? '1px solid var(--accent)' : 'none',
              display: 'grid', placeItems: 'center',
              flexShrink: 0,
            }}>
              <MIcon name="calendar" size={16} color={f.state === 'next' ? 'var(--accent-ink)' : 'var(--ink-2)'}/>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 500 }}>{f.t}</div>
              <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)' }}>{f.d} · {f.s}</div>
            </div>
            {f.state === 'next' ? <MPill kind="accent">NEXT</MPill> : <MPill>AUTO</MPill>}
          </div>
        ))}
      </div>
    </div>
  </div>
);

const MeTab = ({ goTo }) => {
  const f = window.PD.founder;
  return (
    <div>
      <div className="px" style={{ paddingTop: 14, paddingBottom: 16 }}>
        <div className="m-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: 18, background: 'var(--bg-tint)', borderBottom: '1px dashed var(--line)' }}>
            <div className="eyebrow" style={{ color: 'var(--accent-ink)' }}>DIGITAL RESIDENT</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 10 }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--ink)', color: 'var(--bg)', display: 'grid', placeItems: 'center', fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 22 }}>{f.initials}</div>
              <div>
                <div className="h-display" style={{ fontSize: 20 }}>{f.name}</div>
                <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)' }}>PR-49281-MX</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 12, flexWrap: 'wrap' }}>
              <span className="m-stamp">KYC ✓</span>
              <span className="m-stamp" style={{ color: 'var(--accent)' }}>AOC</span>
              <span className="m-stamp" style={{ color: 'var(--success)' }}>BG ✓</span>
            </div>
          </div>
          <div style={{ padding: '4px 18px' }}>
            {[
              ['Standing', 'GOOD'],
              ['2FA', 'Hardware key'],
              ['Renews', '14·MAR·2027'],
              ['Linked entities', '1'],
            ].map(([k,v])=>(
              <div key={k} className="list-row" style={{ padding: '12px 0' }}>
                <span style={{ fontSize: 13, color: 'var(--ink-3)', flex: 1 }}>{k}</span>
                <span style={{ fontSize: 13, fontWeight: 500 }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px" style={{ paddingBottom: 24 }}>
        <div className="m-card" style={{ padding: '4px 14px' }}>
          {[
            { i: 'wallet', t: 'Billing & payments' },
            { i: 'globe', t: 'Talk to advisor' },
            { i: 'shield', t: 'Privacy & security' },
            { i: 'doc', t: 'Knowledge base' },
          ].map((row,i)=>(
            <div key={i} className="list-row">
              <div className="icon-bubble"><MIcon name={row.i} size={16}/></div>
              <span style={{ flex: 1, fontSize: 14 }}>{row.t}</span>
              <MIcon name="chevron-right" size={14} color="var(--ink-3)"/>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

window.MEntitySelect = MEntitySelect;
window.MEntityRegister = MEntityRegister;
window.MCompliance = MCompliance;
window.MDashboard = MDashboard;
