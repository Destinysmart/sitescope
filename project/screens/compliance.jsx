// Phase III — Compliance: liability insurance, RFSA permit, annual filings.

const Compliance = ({ onComplete, goTo, entityName = 'Gridworks Labs LLC' }) => {
  const [insurance, setInsurance] = useState(true);
  const [onsiteDays, setOnsiteDays] = useState(45);
  const [needsRFSA, setNeedsRFSA] = useState(false);

  const insuranceRequired = onsiteDays > 30;

  return (
    <div className="page">
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 28 }}>
        <div>
          <div className="eyebrow">PHASE III · COMPLIANCE & OPERATIONS</div>
          <h1 className="h-display" style={{ fontSize: 38, margin: '8px 0 0' }}>Set up the guardrails.</h1>
          <p style={{ color: 'var(--ink-3)', maxWidth: 580, marginTop: 12 }}>
            Two questions decide what {entityName} needs ongoing: how much you operate physically in the zone,
            and whether you handle regulated money.
          </p>
        </div>
        <Pill kind="accent" dot>{entityName}</Pill>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 32, alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Liability insurance card */}
          <div className="card card-pad">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
              <div>
                <div className="eyebrow">REQUIREMENT 01</div>
                <h2 className="h-display" style={{ fontSize: 26, margin: '6px 0 4px' }}>Mandatory liability insurance</h2>
                <p style={{ color: 'var(--ink-3)', maxWidth: 500, fontSize: 14 }}>
                  Required for any entity doing business in the zone for more than 30 days a year.
                  Standard premium $260/yr, underwritten by Allianz Caribbean.
                </p>
              </div>
              {insuranceRequired ? <Pill kind="warn" dot>REQUIRED FOR YOU</Pill> : <Pill>OPTIONAL</Pill>}
            </div>

            <div className="card-flat" style={{ padding: 20, marginTop: 20 }}>
              <label className="field-label" style={{ marginBottom: 12 }}>How many days per year will {entityName} operate inside the zone?</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <input
                  type="range"
                  min="0" max="365" value={onsiteDays}
                  onChange={(e) => setOnsiteDays(parseInt(e.target.value))}
                  style={{ flex: 1, accentColor: 'oklch(0.42 0.085 200)' }}
                />
                <div style={{ minWidth: 80, textAlign: 'right' }}>
                  <span className="mono" style={{ fontSize: 22, fontFamily: 'var(--serif)' }}>{onsiteDays}</span>
                  <span style={{ fontSize: 12, color: 'var(--ink-3)', marginLeft: 4 }}>days</span>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 11, color: 'var(--ink-4)', fontFamily: 'var(--mono)', letterSpacing: '0.05em' }}>
                <span>0 (REMOTE-ONLY)</span>
                <span>30 (THRESHOLD)</span>
                <span>365 (FULL-TIME)</span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 18, padding: '14px 16px', borderRadius: 'var(--r-sm)', background: insuranceRequired ? 'var(--gold-soft)' : 'var(--bg-tint)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Toggle checked={insurance || insuranceRequired} onChange={(v) => insuranceRequired ? null : setInsurance(v)} />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>Allianz Caribbean · Standard policy</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>$1M coverage, 30-day cancellation, $260/yr</div>
                </div>
              </div>
              <span className="mono" style={{ fontSize: 18, fontFamily: 'var(--serif)' }}>$260<span style={{ fontSize: 11, color: 'var(--ink-3)' }}>/yr</span></span>
            </div>
          </div>

          {/* RFSA permit card */}
          <div className="card card-pad">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
              <div>
                <div className="eyebrow">REQUIREMENT 02</div>
                <h2 className="h-display" style={{ fontSize: 26, margin: '6px 0 4px' }}>RFSA fintech permit</h2>
                <p style={{ color: 'var(--ink-3)', maxWidth: 500, fontSize: 14 }}>
                  If your app handles money — payments, custody, lending, securities — you need a permit from the
                  Roatán Financial Services Authority. Most software businesses don't.
                </p>
              </div>
              <Pill>CONDITIONAL</Pill>
            </div>

            <div className="card-flat" style={{ padding: 20, marginTop: 20 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  'Custody of customer funds',
                  'Payment processing or money transmission',
                  'Lending, credit, or buy-now-pay-later',
                  'Securities issuance or trading',
                  'Crypto exchange or staking-as-a-service',
                  'None of the above',
                ].map((opt, i) => (
                  <label key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', background: 'var(--bg-elev)', borderRadius: 'var(--r-sm)', cursor: 'pointer', border: '1px solid var(--line)' }}>
                    <input type="checkbox" defaultChecked={i === 5} onChange={(e) => i !== 5 && setNeedsRFSA(e.target.checked)} style={{ accentColor: 'var(--accent)' }}/>
                    <span style={{ fontSize: 14 }}>{opt}</span>
                  </label>
                ))}
              </div>
            </div>

            {needsRFSA && (
              <div style={{ marginTop: 18, padding: 16, background: 'var(--warn-soft)', border: '1px solid oklch(0.85 0.05 60)', borderRadius: 'var(--r-sm)' }}>
                <div className="eyebrow" style={{ color: 'oklch(0.40 0.10 60)', marginBottom: 8 }}>RFSA APPLICATION TRIGGERED</div>
                <p style={{ fontSize: 13, color: 'var(--ink-2)', margin: 0 }}>
                  We'll route you to a separate licensing flow after activation. Application fee $2,500 + ongoing capital requirements.
                  Median approval: 6–10 weeks.
                </p>
              </div>
            )}
          </div>

          {/* Annual filing calendar */}
          <div className="card card-pad">
            <div className="eyebrow">REQUIREMENT 03</div>
            <h2 className="h-display" style={{ fontSize: 26, margin: '6px 0 12px' }}>Annual filing calendar</h2>
            <p style={{ color: 'var(--ink-3)', maxWidth: 500, fontSize: 14 }}>
              We auto-prepare these filings 30 days before each deadline. You confirm and sign — we file.
            </p>

            <div style={{ marginTop: 20, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
              {[
                { d: '15 JAN', t: 'Annual report', sub: 'Registry refresh' },
                { d: '31 MAR', t: 'Tax disclosure', sub: 'Per elected law' },
                { d: '30 JUN', t: 'Insurance renewal', sub: 'Auto if enrolled' },
                { d: '30 SEP', t: 'AOC renewal', sub: 'You + entity' },
              ].map((f, i) => (
                <div key={i} style={{ padding: 16, background: 'var(--bg-tint)', borderRadius: 'var(--r-sm)', border: '1px solid var(--line)' }}>
                  <div className="mono" style={{ fontSize: 11, color: 'var(--accent-ink)', letterSpacing: '0.1em' }}>{f.d}</div>
                  <div style={{ fontSize: 14, fontWeight: 500, marginTop: 6 }}>{f.t}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>{f.sub}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
            <button className="btn btn-ghost" onClick={() => goTo('register')}>← Back to filing</button>
            <button className="btn btn-primary btn-lg" onClick={onComplete}>Activate &amp; go to dashboard <Icon name="arrow-right" size={14}/></button>
          </div>
        </div>

        {/* Sidebar */}
        <div style={{ position: 'sticky', top: 80, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Receipt
            title="Annual recurring"
            items={[
              { label: 'Founder e-Residency', amount: 130 },
              { label: 'Entity residency', amount: 130 },
              { label: 'Registered agent', amount: 150 },
              { label: 'Liability insurance', amount: 260, on: insurance || insuranceRequired },
              { label: 'RFSA permit', amount: 2500, on: needsRFSA },
            ]}
          />
          <div className="card card-pad" style={{ background: 'var(--ink)', color: 'var(--bg)' }}>
            <div className="eyebrow" style={{ color: 'oklch(0.7 0.05 200)', marginBottom: 8 }}>NEXT</div>
            <div style={{ fontFamily: 'var(--serif)', fontSize: 22, lineHeight: 1.15 }}>Filing packet to Próspera Registry</div>
            <p style={{ fontSize: 13, color: 'oklch(0.78 0.005 250)', marginTop: 10 }}>
              We bundle everything signed — Articles, AOCs, agent designation, insurance binder — and submit
              in a single transaction. You'll get a registry number within 24 hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

window.Compliance = Compliance;
