// Mobile screens — landing, onboarding, entity selection, dashboard.

/* ===== Welcome / marketing splash ===== */
const MWelcome = ({ onStart, onSignIn }) => (
  <div className="mobile-screen" style={{
    background: 'linear-gradient(165deg, oklch(0.985 0.006 85) 0%, oklch(0.94 0.025 200) 100%)',
  }}>
    <div className="ScrollView">
      {/* Brand */}
      <div className="px" style={{ paddingTop: 24, display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--ink)', color: 'var(--bg)', display: 'grid', placeItems: 'center', fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 20 }}>P</div>
        <div>
          <div style={{ fontFamily: 'var(--serif)', fontSize: 18 }}>Próspera</div>
          <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--ink-3)' }}>ZEDE · ROATÁN</div>
        </div>
      </div>

      {/* Hero */}
      <div className="px" style={{ paddingTop: 40, paddingBottom: 24 }}>
        <MPill kind="accent" dot style={{ marginBottom: 18 }}>OPEN FOR INCORPORATION</MPill>
        <h1 className="h-display" style={{ fontSize: 44, margin: 0 }}>
          Incorporate in the <span className="serif-i">most flexible</span> jurisdiction on Earth.
        </h1>
        <p style={{ color: 'var(--ink-2)', fontSize: 15, marginTop: 18, lineHeight: 1.5 }}>
          Form an entity in <span className="mono" style={{ background: 'var(--accent-soft)', padding: '1px 5px', borderRadius: 4 }}>14 days</span>.
          Choose any of <span className="mono">36</span> common-law systems. Operate from anywhere.
        </p>
      </div>

      {/* Passport card */}
      <div className="px" style={{ paddingBottom: 24 }}>
        <div className="m-card" style={{ borderRadius: 18, padding: 18, boxShadow: '0 16px 40px oklch(0.20 0.02 250 / 0.10)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div className="eyebrow" style={{ color: 'var(--accent-ink)' }}>DIGITAL RESIDENT</div>
              <div className="h-display" style={{ fontSize: 22, marginTop: 8, lineHeight: 1.05 }}>Marisol Castaño</div>
            </div>
            <div style={{ width: 28, height: 28, borderRadius: 7, background: 'var(--ink)', color: 'var(--bg)', display: 'grid', placeItems: 'center', fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 16 }}>P</div>
          </div>
          <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8, fontSize: 11 }}>
            {[['ID','PR-49281-MX'],['ISSUED','14·MAR·26'],['EXPIRES','14·MAR·27'],['ENTITIES','2 ACTIVE']].map(([k,v]) => (
              <div key={k}>
                <div className="mono" style={{ fontSize: 8, letterSpacing: '0.16em', color: 'var(--ink-4)' }}>{k}</div>
                <div className="mono" style={{ color: 'var(--ink)' }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 14, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <span className="m-stamp">KYC ✓</span>
            <span className="m-stamp" style={{ color: 'var(--accent)' }}>AOC SIGNED</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="px" style={{ paddingBottom: 24 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {[['2,847','entities'],['$8.6B','capital'],['96','countries']].map(([n,l],i)=>(
            <div key={i} style={{ padding: 12, background: 'var(--bg-elev)', borderRadius: 12, border: '1px solid var(--line)' }}>
              <div className="h-display" style={{ fontSize: 22 }}>{n}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 3 phases summary */}
      <div className="px" style={{ paddingBottom: 24 }}>
        <div className="eyebrow" style={{ marginBottom: 12 }}>HOW IT WORKS</div>
        <div className="gap-12">
          {[
            { n:'I',  t:'Become a resident',     s:'KYC + AOC · ~30 min · $130/yr', i:'fingerprint' },
            { n:'II', t:'File your entity',      s:'Pick law · 5–14 days · $430+',   i:'building' },
            { n:'III',t:'Stay compliant',        s:'Insurance + filings · automated', i:'compass' },
          ].map((p,i)=>(
            <div key={i} className="m-card" style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              <div style={{
                width: 44, height: 44, borderRadius: '50%',
                background: 'var(--bg-tint)', border: '1px solid var(--line-2)',
                display: 'grid', placeItems: 'center',
                fontFamily: 'var(--serif)', fontSize: 20, fontStyle: 'italic',
                color: 'var(--accent-ink)',
              }}>{p.n}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 18, lineHeight: 1.1 }}>{p.t}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 4 }}>{p.s}</div>
              </div>
              <MIcon name={p.i} size={20} color="var(--ink-3)"/>
            </div>
          ))}
        </div>
      </div>

      <div style={{ height: 12 }}/>
    </div>

    {/* Bottom CTA */}
    <div className="px" style={{ padding: '14px 20px 32px', borderTop: '1px solid var(--line)', background: 'var(--bg-elev)', display: 'flex', flexDirection: 'column', gap: 8 }}>
      <button className="m-btn m-btn-primary Pressable" onClick={onStart}>
        Begin incorporation <MIcon name="arrow-right" size={16}/>
      </button>
      <button className="m-btn m-btn-ghost Pressable" onClick={onSignIn}>I already have an account</button>
    </div>
  </div>
);

/* ===== Phase I — Onboarding (mobile) ===== */
const MOnboarding = ({ onComplete, onBack }) => {
  const [step, setStep] = useState(0);
  const [residency, setResidency] = useState('e');
  const [idUploaded, setIdUploaded] = useState(false);
  const [bgPassed, setBgPassed] = useState(false);
  const [bgRunning, setBgRunning] = useState(false);
  const [signature, setSignature] = useState('');
  const [signed, setSigned] = useState(false);

  const titles = ['Residency tier', 'Verify identity', 'Background check', 'Sign AOC'];
  const canAdvance =
    (step === 0) ||
    (step === 1 && idUploaded) ||
    (step === 2 && bgPassed) ||
    (step === 3 && signed);

  const startBg = () => { setBgRunning(true); setTimeout(() => { setBgRunning(false); setBgPassed(true); }, 1600); };

  return (
    <div className="mobile-screen">
      <MHeader title={`Phase I · ${step + 1}/4`} onBack={() => step > 0 ? setStep(step - 1) : onBack()} right={<div style={{ width: 36 }}/>}/>

      <div style={{ padding: '12px 20px 0' }}>
        <StepDots count={4} current={step}/>
      </div>

      <div className="ScrollView" key={step}>
        <div className="section-h fade-up" style={{ paddingTop: 18 }}>
          <div className="eyebrow">PHASE I · FOUNDER</div>
          <h2>{titles[step]}</h2>
          {step === 0 && <p>Both tiers cost $130/year and grant the same legal standing.</p>}
          {step === 1 && <p>Upload a government-issued ID. Verified in under 2 minutes.</p>}
          {step === 2 && <p>We screen against international sanctions and criminal records.</p>}
          {step === 3 && <p>The AOC binds you to Próspera's Charter and arbitration system.</p>}
        </div>

        <div className="px" style={{ paddingTop: 18, paddingBottom: 20 }}>
          {step === 0 && (
            <div className="gap-12">
              {[
                { id: 'e', t: 'e-Residency', s: 'Remote founders. Operate from anywhere.', tag: 'Most picked', bullets: ['No physical presence', 'Sign online', 'Same legal standing'] },
                { id: 'p', t: 'Physical Residency', s: 'Founders living in the ZEDE.', bullets: ['Live & work in zone', 'Biometric on-site', 'Visa support'] },
              ].map(o => (
                <button key={o.id} className="select-card Pressable" data-active={residency === o.id ? 'true' : 'false'} onClick={() => setResidency(o.id)}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                    <div>
                      <div style={{ fontFamily: 'var(--serif)', fontSize: 22, lineHeight: 1.1 }}>{o.t}</div>
                      <div style={{ fontSize: 12, color: residency === o.id ? 'oklch(0.78 0.005 250)' : 'var(--ink-3)', marginTop: 4 }}>{o.s}</div>
                    </div>
                    <div style={{
                      width: 18, height: 18, borderRadius: '50%',
                      border: residency === o.id ? '5px solid var(--bg)' : '1.5px solid var(--line-2)',
                      background: residency === o.id ? 'var(--accent)' : 'transparent',
                      flexShrink: 0,
                    }}/>
                  </div>
                  <div style={{ marginTop: 14, display: 'flex', alignItems: 'baseline', gap: 4 }}>
                    <span style={{ fontFamily: 'var(--serif)', fontSize: 24 }}>$130</span>
                    <span style={{ fontSize: 11, color: residency === o.id ? 'oklch(0.7 0.005 250)' : 'var(--ink-3)' }}>per year</span>
                    {o.tag && <span style={{ marginLeft: 'auto', fontSize: 10, fontFamily: 'var(--mono)', letterSpacing: '0.08em', color: residency === o.id ? 'oklch(0.85 0.05 200)' : 'var(--accent-ink)' }}>{o.tag.toUpperCase()}</span>}
                  </div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '12px 0 0', display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
                    {o.bullets.map((b,i) => (
                      <li key={i} style={{ display: 'flex', gap: 8, alignItems: 'center', color: residency === o.id ? 'oklch(0.85 0.005 250)' : 'var(--ink-2)' }}>
                        <MIcon name="check" size={13} stroke={2.5}/>{b}
                      </li>
                    ))}
                  </ul>
                </button>
              ))}
            </div>
          )}

          {step === 1 && (
            <div className="gap-16">
              <button className="Pressable" onClick={() => setIdUploaded(true)} style={{
                padding: 24, borderRadius: 14,
                background: idUploaded ? 'var(--accent-soft)' : 'var(--bg-tint)',
                border: '1px dashed ' + (idUploaded ? 'var(--accent)' : 'var(--line-2)'),
                textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 10,
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <MIcon name={idUploaded ? 'check' : 'upload'} size={22}/>
                  {idUploaded && <MPill kind="success" dot>VERIFIED</MPill>}
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 500 }}>Government ID</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>Passport or driver's license</div>
                </div>
                {!idUploaded && <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)' }}>TAP TO SIMULATE UPLOAD</span>}
              </button>

              <div>
                <div className="m-field-label">Full legal name</div>
                <input className="m-input" defaultValue="Marisol Castaño Vega"/>
              </div>
              <div>
                <div className="m-field-label">Date of birth</div>
                <input className="m-input" defaultValue="1991-04-12"/>
              </div>
              <div>
                <div className="m-field-label">Country of citizenship</div>
                <input className="m-input" defaultValue="Mexico"/>
              </div>
              <div className="m-card flat" style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <MIcon name="lock" size={16}/>
                <div style={{ fontSize: 12, color: 'var(--ink-2)' }}>
                  Encrypted in transit and at rest. ID image shredded within 30 days of approval.
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="gap-12">
              {[
                { name: 'OFAC, UN, EU sanctions' },
                { name: 'INTERPOL Red Notices' },
                { name: 'Adverse media' },
                { name: 'PEP database' },
              ].map((s,i)=>(
                <div key={i} className="m-card flat" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{
                      width: 10, height: 10, borderRadius: '50%',
                      background: bgPassed ? 'var(--success)' : (bgRunning ? 'var(--warn)' : 'var(--line-2)'),
                    }}/>
                    <span style={{ fontSize: 14 }}>{s.name}</span>
                  </div>
                  <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)' }}>
                    {bgPassed ? 'CLEARED' : bgRunning ? 'QUERYING' : 'PENDING'}
                  </span>
                </div>
              ))}

              {!bgPassed && (
                <button className="m-btn m-btn-accent Pressable" onClick={startBg} disabled={bgRunning}>
                  {bgRunning ? 'Screening…' : 'Run screening'}
                </button>
              )}
              {bgPassed && <MPill kind="success" dot style={{ alignSelf: 'center' }}>All checks passed</MPill>}
            </div>
          )}

          {step === 3 && (
            <div className="gap-16">
              <div style={{
                background: 'var(--bg-tint)', border: '1px solid var(--line)',
                borderRadius: 12, padding: 18, height: 240, overflow: 'auto',
                fontFamily: 'var(--serif)', fontSize: 14, lineHeight: 1.55, color: 'var(--ink-2)',
              }}>
                <div className="eyebrow" style={{ marginBottom: 8 }}>AOC · v4.2 · 2026</div>
                <p><strong>Article I — Mutual Recognition.</strong> The Resident and Próspera ZEDE recognize each other as parties bound by this Agreement.</p>
                <p><strong>Article II — Choice of Law.</strong> The Resident may elect any one of the 36 Approved Common-Law Systems for any contractual relationship.</p>
                <p><strong>Article III — Arbitration.</strong> All disputes resolved through the Próspera Arbitration Center.</p>
                <p><strong>Article IV — Annual Renewal.</strong> Residency renews each year upon payment of the prescribed fee.</p>
              </div>

              <div className="m-card">
                <div className="eyebrow">SIGN HERE</div>
                <input
                  className="m-input"
                  value={signature}
                  onChange={(e) => setSignature(e.target.value)}
                  placeholder="Marisol Castaño Vega"
                  style={{ marginTop: 12, fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 22, textAlign: 'center', padding: 16 }}
                />
                <button
                  className="m-btn m-btn-accent Pressable"
                  style={{ marginTop: 14, opacity: signature ? 1 : 0.4 }}
                  disabled={!signature || signed}
                  onClick={() => setSigned(true)}
                >
                  {signed ? <><MIcon name="check" size={14}/> Sealed</> : <><MIcon name="pen" size={14}/> Apply seal</>}
                </button>
                {signed && (
                  <div style={{ marginTop: 12, padding: 12, border: '1px dashed var(--gold)', borderRadius: 8, background: 'var(--gold-soft)', textAlign: 'center' }}>
                    <span className="m-stamp" style={{ borderColor: 'var(--gold)', color: 'var(--gold)' }}>FILED · REGISTRY</span>
                    <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 6 }}>Tx: 0x9f2c…ae71</div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="px" style={{ padding: '14px 20px 24px', borderTop: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
        <button
          className="m-btn m-btn-primary Pressable"
          style={canAdvance ? {} : { opacity: 0.4, pointerEvents: 'none' }}
          onClick={() => step < 3 ? setStep(step + 1) : onComplete({ residency })}
        >
          {step === 3 ? 'Activate residency' : 'Continue'} <MIcon name="arrow-right" size={16}/>
        </button>
      </div>
    </div>
  );
};

window.MWelcome = MWelcome;
window.MOnboarding = MOnboarding;
