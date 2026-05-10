// Phase 1 — Founder onboarding: residency, KYC, AOC.

const Onboarding = ({ onComplete, goTo }) => {
  const [step, setStep] = useState(0);
  const [residency, setResidency] = useState('e');
  const [idUploaded, setIdUploaded] = useState(false);
  const [bgPassed, setBgPassed] = useState(false);
  const [aocSigned, setAocSigned] = useState(false);
  const [signature, setSignature] = useState('');

  const steps = ['Residency tier', 'Identity', 'Background check', 'Agreement of Coexistence'];

  return (
    <div className="page" style={{ maxWidth: 1100 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
        <div>
          <div className="eyebrow">PHASE I · FOUNDER ONBOARDING</div>
          <h1 className="h-display" style={{ fontSize: 40, margin: '8px 0 0' }}>Become a digital resident.</h1>
        </div>
        <Stepper steps={steps} current={step}/>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 32, alignItems: 'flex-start' }}>
        <div className="card card-pad" style={{ padding: 36, minHeight: 540 }}>
          {step === 0 && <ResidencyStep value={residency} onChange={setResidency}/>}
          {step === 1 && <IdentityStep uploaded={idUploaded} setUploaded={setIdUploaded}/>}
          {step === 2 && <BackgroundStep passed={bgPassed} setPassed={setBgPassed}/>}
          {step === 3 && <AOCStep signed={aocSigned} setSigned={setAocSigned} signature={signature} setSignature={setSignature}/>}

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 36, paddingTop: 24, borderTop: '1px solid var(--line)' }}>
            <button className="btn btn-ghost" onClick={() => step > 0 ? setStep(step - 1) : goTo('marketing')}>
              ← {step > 0 ? 'Back' : 'Exit'}
            </button>
            <button
              className="btn btn-primary"
              disabled={
                (step === 1 && !idUploaded) ||
                (step === 2 && !bgPassed) ||
                (step === 3 && !aocSigned)
              }
              style={
                ((step === 1 && !idUploaded) || (step === 2 && !bgPassed) || (step === 3 && !aocSigned))
                  ? { opacity: 0.4, pointerEvents: 'none' } : {}
              }
              onClick={() => {
                if (step < 3) setStep(step + 1);
                else onComplete({ residency });
              }}
            >
              {step === 3 ? 'Activate residency' : 'Continue'} <Icon name="arrow-right" size={14}/>
            </button>
          </div>
        </div>

        <div style={{ position: 'sticky', top: 80, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Receipt
            title="Phase I total"
            items={[
              { label: residency === 'e' ? 'e-Residency (annual)' : 'Physical residency (annual)', amount: 130 },
              { label: 'KYC + background check', amount: 0 },
              { label: 'Agreement of Coexistence', amount: 0 },
            ]}
          />
          <div className="card card-pad" style={{ background: 'var(--bg-tint)' }}>
            <div className="eyebrow" style={{ marginBottom: 8 }}>WHY THIS COMES FIRST</div>
            <p style={{ fontSize: 13, color: 'var(--ink-2)', margin: 0 }}>
              You can't register a business as an anonymous third party.
              Próspera requires a digital identity for every founder before any entity can be filed in your name.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ----- Step 0: residency tier ----- */
const ResidencyStep = ({ value, onChange }) => (
  <>
    <h2 className="h-display" style={{ fontSize: 30, marginTop: 0 }}>Choose how you'll live in Próspera.</h2>
    <p style={{ color: 'var(--ink-3)', maxWidth: 560 }}>
      Both tiers cost <span className="mono">$130/year</span> and grant the same legal standing —
      what differs is whether you set foot in the zone.
    </p>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 28 }}>
      <ResidencyCard
        active={value === 'e'} onClick={() => onChange('e')}
        title="e-Residency"
        sub="Remote founders. Operate from anywhere."
        bullets={['No physical presence required', 'Sign all documents online', 'Same legal status as physical', 'Renewable annually']}
        tag="Most founders pick this"
      />
      <ResidencyCard
        active={value === 'p'} onClick={() => onChange('p')}
        title="Physical Residency"
        sub="Founders living in the ZEDE."
        bullets={['Live & work in Próspera', 'On-site biometric enrollment', 'Visa support included', 'Required for some permits']}
      />
    </div>
  </>
);

const ResidencyCard = ({ active, onClick, title, sub, bullets, tag }) => (
  <button
    onClick={onClick}
    style={{
      textAlign: 'left',
      padding: 24,
      borderRadius: 'var(--r-lg)',
      background: active ? 'var(--ink)' : 'var(--bg-elev)',
      color: active ? 'var(--bg)' : 'var(--ink)',
      border: active ? '1px solid var(--ink)' : '1px solid var(--line)',
      transition: 'all .15s ease',
      position: 'relative',
    }}
  >
    {tag && (
      <span className="pill" style={{
        position: 'absolute', top: 16, right: 16,
        background: active ? 'oklch(0.7 0.05 200)' : 'var(--accent-soft)',
        color: active ? 'var(--ink)' : 'var(--accent-ink)',
        border: 0,
      }}>{tag}</span>
    )}
    <div style={{
      width: 14, height: 14, borderRadius: '50%',
      border: active ? '4px solid var(--bg)' : '1px solid var(--line-2)',
      background: active ? 'var(--accent)' : 'transparent',
      marginBottom: 18,
    }}/>
    <div style={{ fontFamily: 'var(--serif)', fontSize: 28, letterSpacing: '-0.01em' }}>{title}</div>
    <div style={{ fontSize: 14, color: active ? 'oklch(0.78 0.01 250)' : 'var(--ink-3)', marginTop: 4 }}>{sub}</div>
    <div style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
      <span className="mono" style={{ fontSize: 28, fontFamily: 'var(--serif)' }}>$130</span>
      <span style={{ fontSize: 12, color: active ? 'oklch(0.7 0.005 250)' : 'var(--ink-3)' }}>per year</span>
    </div>
    <ul style={{ listStyle: 'none', padding: 0, margin: '20px 0 0', display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13 }}>
      {bullets.map((b, i) => (
        <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', color: active ? 'oklch(0.85 0.005 250)' : 'var(--ink-2)' }}>
          <Icon name="check" size={13} stroke={2.5}/> {b}
        </li>
      ))}
    </ul>
  </button>
);

/* ----- Step 1: identity ----- */
const IdentityStep = ({ uploaded, setUploaded }) => (
  <>
    <h2 className="h-display" style={{ fontSize: 30, marginTop: 0 }}>Verify your identity.</h2>
    <p style={{ color: 'var(--ink-3)', maxWidth: 560 }}>
      Upload a government-issued ID. We use Onfido for liveness + document forensics —
      typically verified in under 2 minutes.
    </p>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 24 }}>
      <UploadTile
        label="Government ID"
        sub="Passport or driver's license"
        done={uploaded}
        onClick={() => setUploaded(true)}
      />
      <UploadTile
        label="Selfie / liveness"
        sub="Auto-captured on next step"
        done={uploaded}
        soft
      />
    </div>

    <div className="card-flat" style={{ marginTop: 24, padding: 18, display: 'flex', gap: 14, alignItems: 'flex-start' }}>
      <Icon name="lock" size={18}/>
      <div style={{ fontSize: 13, color: 'var(--ink-2)' }}>
        <strong style={{ color: 'var(--ink)' }}>Encrypted in transit and at rest.</strong> Your ID image is shredded
        within 30 days of approval. Próspera retains only the verification token.
      </div>
    </div>

    <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
      <Field label="Full legal name" placeholder="Marisol Castaño Vega" defaultValue="Marisol Castaño Vega"/>
      <Field label="Date of birth" placeholder="1991-04-12" defaultValue="1991-04-12"/>
      <Field label="Country of citizenship" placeholder="Mexico" defaultValue="Mexico"/>
      <Field label="Email" placeholder="you@domain.com" defaultValue="marisol@gridworks.io"/>
    </div>
  </>
);

const Field = ({ label, ...p }) => (
  <label className="field">
    <span className="field-label">{label}</span>
    <input className="input" {...p}/>
  </label>
);

const UploadTile = ({ label, sub, done, onClick, soft }) => (
  <button
    onClick={onClick}
    disabled={soft}
    style={{
      padding: 28,
      borderRadius: 'var(--r-lg)',
      background: done ? 'var(--accent-soft)' : 'var(--bg-tint)',
      border: '1px dashed ' + (done ? 'var(--accent)' : 'var(--line-2)'),
      color: 'var(--ink)',
      textAlign: 'left',
      cursor: soft ? 'default' : 'pointer',
      opacity: soft ? 0.55 : 1,
      transition: 'all .12s ease',
      display: 'flex', flexDirection: 'column', gap: 12,
    }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Icon name={done ? 'check' : 'upload'} size={22} stroke={1.5}/>
      {done && <Pill kind="success" dot>VERIFIED</Pill>}
    </div>
    <div>
      <div style={{ fontSize: 16, fontWeight: 500 }}>{label}</div>
      <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 4 }}>{sub}</div>
    </div>
    {!done && !soft && <span className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>CLICK TO SIMULATE UPLOAD</span>}
  </button>
);

/* ----- Step 2: background check ----- */
const BackgroundStep = ({ passed, setPassed }) => {
  const [running, setRunning] = useState(false);
  const start = () => {
    setRunning(true);
    setTimeout(() => { setRunning(false); setPassed(true); }, 1800);
  };
  return (
    <>
      <h2 className="h-display" style={{ fontSize: 30, marginTop: 0 }}>Run background check.</h2>
      <p style={{ color: 'var(--ink-3)', maxWidth: 560 }}>
        Próspera screens against international sanctions and criminal records via three providers.
        Results return in under 24 hours; most return in seconds.
      </p>

      <div className="card-flat" style={{ marginTop: 28, padding: 24 }}>
        <div className="eyebrow" style={{ marginBottom: 14 }}>SCREENING SOURCES</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { name: 'OFAC, UN, EU sanctions', state: passed ? 'Cleared' : (running ? 'Querying…' : 'Pending') },
            { name: 'INTERPOL Red Notices', state: passed ? 'Cleared' : (running ? 'Querying…' : 'Pending') },
            { name: 'Adverse media (LexisNexis)', state: passed ? 'No matches' : (running ? 'Querying…' : 'Pending') },
            { name: 'PEP database', state: passed ? 'Not flagged' : (running ? 'Querying…' : 'Pending') },
          ].map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', background: 'var(--bg-elev)', borderRadius: 'var(--r-sm)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{
                  width: 10, height: 10, borderRadius: '50%',
                  background: passed ? 'var(--success)' : (running ? 'var(--warn)' : 'var(--line-2)'),
                  animation: running ? 'shimmer 1s linear infinite' : 'none',
                }}/>
                <span style={{ fontSize: 14 }}>{s.name}</span>
              </div>
              <span className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>{s.state.toUpperCase()}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 28, display: 'flex', gap: 12, alignItems: 'center' }}>
        {!passed && (
          <button className="btn btn-accent" onClick={start} disabled={running}>
            {running ? 'Screening…' : 'Run screening'}
          </button>
        )}
        {passed && (
          <Pill kind="success" dot>All checks passed — proceed to AOC</Pill>
        )}
      </div>
    </>
  );
};

/* ----- Step 3: AOC sign ----- */
const AOCStep = ({ signed, setSigned, signature, setSignature }) => (
  <>
    <h2 className="h-display" style={{ fontSize: 30, marginTop: 0 }}>Sign your Agreement of Coexistence.</h2>
    <p style={{ color: 'var(--ink-3)', maxWidth: 560 }}>
      The AOC is the social contract between you and the ZEDE — binding you to its Charter and
      to the Próspera Arbitration Center for any dispute.
    </p>

    <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 24, marginTop: 28 }}>
      <div style={{
        background: 'var(--bg-tint)',
        border: '1px solid var(--line)',
        borderRadius: 'var(--r-md)',
        padding: '24px 28px',
        height: 360,
        overflow: 'auto',
        fontFamily: 'var(--serif)',
        fontSize: 15,
        lineHeight: 1.6,
        color: 'var(--ink-2)',
      }}>
        <div className="eyebrow" style={{ marginBottom: 8 }}>AGREEMENT OF COEXISTENCE · v4.2 · 2026</div>
        <h3 className="h-display" style={{ fontSize: 24, margin: '8px 0 16px' }}>Article I — Mutual Recognition</h3>
        <p>The undersigned (the "Resident") and Próspera ZEDE (the "Zone") hereby acknowledge each other as legitimate parties bound by this Agreement and by the Charter of Próspera, as amended.</p>
        <h3 className="h-display" style={{ fontSize: 24, margin: '20px 0 16px' }}>Article II — Choice of Law</h3>
        <p>The Resident may elect, in any contractual relationship within the Zone, the legal framework of any one of the Approved Common-Law Systems published in Annex A. Such election shall be honored by the Próspera Arbitration Center.</p>
        <h3 className="h-display" style={{ fontSize: 24, margin: '20px 0 16px' }}>Article III — Arbitration</h3>
        <p>All disputes between the Resident and any other party within the Zone shall be resolved exclusively through binding arbitration administered by the Próspera Arbitration Center, applying the law of the elected framework.</p>
        <h3 className="h-display" style={{ fontSize: 24, margin: '20px 0 16px' }}>Article IV — Annual Renewal</h3>
        <p>Residency status renews each calendar year upon payment of the prescribed fee and continued compliance with the Charter. Residency may be terminated by either party with thirty days' notice.</p>
        <h3 className="h-display" style={{ fontSize: 24, margin: '20px 0 16px' }}>Article V — Liability</h3>
        <p>The Resident's liability shall be governed by the elected framework. The Zone disclaims all liability except as expressly assumed by the Charter.</p>
      </div>

      <div className="card card-pad">
        <div className="eyebrow">SIGN HERE</div>
        <p style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 8 }}>Type your full legal name. This becomes your binding electronic signature.</p>

        <input
          className="input"
          value={signature}
          onChange={(e) => setSignature(e.target.value)}
          placeholder="Marisol Castaño Vega"
          style={{
            marginTop: 16,
            fontFamily: 'var(--serif)', fontStyle: 'italic',
            fontSize: 26, padding: '18px 16px', textAlign: 'center',
          }}
        />

        <div style={{ marginTop: 16, fontSize: 11, fontFamily: 'var(--mono)', color: 'var(--ink-4)', letterSpacing: '0.08em' }}>
          {signature ? `SIGNED · ${new Date().toUTCString().slice(5, 22)} UTC` : 'AWAITING SIGNATURE'}
        </div>

        <button
          className="btn btn-accent"
          disabled={!signature || signed}
          style={{ marginTop: 18, width: '100%', opacity: !signature ? 0.4 : 1 }}
          onClick={() => setSigned(true)}
        >
          {signed ? <><Icon name="check" size={14}/> Sealed & filed</> : <><Icon name="pen" size={14}/> Apply seal</>}
        </button>

        {signed && (
          <div style={{ marginTop: 18, padding: 14, border: '1px dashed var(--gold)', borderRadius: 'var(--r-sm)', background: 'var(--gold-soft)', textAlign: 'center' }}>
            <div className="stamp" style={{ borderColor: 'var(--gold)', color: 'var(--gold)' }}>FILED · PRÓSPERA REGISTRY</div>
            <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 8, fontFamily: 'var(--mono)' }}>
              Tx: 0x9f2c…ae71 · Block 2,481,902
            </div>
          </div>
        )}
      </div>
    </div>
  </>
);

window.Onboarding = Onboarding;
