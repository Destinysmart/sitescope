// Founder dashboard — shown after Phase I completion, before any entity exists.

const FounderDash = ({ goTo, residency }) => {
  const f = window.PD.founder;
  return (
    <div className="page">
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 32 }}>
        <div>
          <div className="eyebrow">WELCOME, RESIDENT</div>
          <h1 className="h-display" style={{ fontSize: 56, margin: '8px 0 0' }}>Hello, <span className="serif-i">Marisol.</span></h1>
          <p style={{ color: 'var(--ink-3)', maxWidth: 540, marginTop: 12, fontSize: 15 }}>
            Your residency is active. You can now register entities under your name. Most founders file their first within an afternoon.
          </p>
        </div>
        <button className="btn btn-primary btn-lg" onClick={() => goTo('entity-select')}>
          Register your first entity <Icon name="arrow-right" size={14}/>
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 32, alignItems: 'flex-start' }}>
        {/* Resident card */}
        <div className="card" style={{ padding: 0, overflow: 'hidden', background: 'linear-gradient(165deg, var(--bg-elev) 0%, var(--bg-tint) 100%)' }}>
          <div style={{ padding: '32px 32px 28px', display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <div className="eyebrow" style={{ color: 'var(--accent-ink)' }}>PRÓSPERA · {residency === 'p' ? 'PHYSICAL' : 'DIGITAL'} RESIDENT</div>
              <div className="h-display" style={{ fontSize: 42, marginTop: 14, lineHeight: 1.05 }}>{f.name}</div>
              <div style={{ fontSize: 14, color: 'var(--ink-3)', marginTop: 6 }}>{f.location} · {f.email}</div>
            </div>
            <div className="brand-mark" style={{ width: 40, height: 40, fontSize: 22 }}>P</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', borderTop: '1px dashed var(--line)' }}>
            {[
              { k: 'RESIDENT ID',   v: 'PR-49281-MX' },
              { k: 'ISSUED',        v: '14·MAR·2026' },
              { k: 'EXPIRES',       v: '14·MAR·2027' },
              { k: 'STANDING',      v: 'GOOD' },
            ].map((d, i) => (
              <div key={i} style={{ padding: '18px 24px', borderRight: i < 3 ? '1px dashed var(--line)' : 0 }}>
                <div className="mono" style={{ fontSize: 9, letterSpacing: '0.16em', color: 'var(--ink-4)' }}>{d.k}</div>
                <div className="mono" style={{ fontSize: 13, color: 'var(--ink)', marginTop: 4 }}>{d.v}</div>
              </div>
            ))}
          </div>

          <div style={{ padding: '20px 32px', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <span className="stamp">KYC ✓</span>
            <span className="stamp" style={{ color: 'var(--accent)', transform: 'rotate(2deg)' }}>AOC SIGNED</span>
            <span className="stamp" style={{ color: 'var(--success)', transform: 'rotate(-1deg)' }}>BG CHECK</span>
            <span className="stamp" style={{ color: 'var(--ink-3)', transform: 'rotate(1deg)' }}>FEE PAID</span>
          </div>
        </div>

        {/* Next steps */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="card card-pad">
            <div className="eyebrow">YOUR NEXT MOVES</div>
            {[
              { i: 'building',  t: 'Register your first entity',  s: 'Choose LLC, Corp, Fund, or Foundation', cta: 'Begin', go: 'entity-select' },
              { i: 'briefcase', t: 'Invite a co-founder',          s: 'They\'ll need their own residency', cta: 'Invite' },
              { i: 'doc',       t: 'Upload your existing entity',  s: 'Migrate from another jurisdiction', cta: 'Migrate' },
            ].map((m, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 0', borderTop: i > 0 ? '1px dashed var(--line)' : 'none' }}>
                <div style={{ width: 40, height: 40, borderRadius: 'var(--r-sm)', background: 'var(--bg-tint)', display: 'grid', placeItems: 'center' }}>
                  <Icon name={m.i} size={18} stroke={1.4}/>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>{m.t}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>{m.s}</div>
                </div>
                <button className="btn btn-secondary btn-sm" onClick={() => m.go && goTo(m.go)}>{m.cta} →</button>
              </div>
            ))}
          </div>

          <div className="card card-pad" style={{ background: 'var(--bg-tint)' }}>
            <div className="eyebrow">RECENT ACTIVITY</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '12px 0 0', display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13 }}>
              {[
                { t: 'AOC sealed and filed', m: '2 minutes ago' },
                { t: 'Background check passed', m: '4 minutes ago' },
                { t: 'Identity verified by Onfido', m: '7 minutes ago' },
                { t: 'e-Residency fee charged $130', m: '8 minutes ago' },
              ].map((a, i) => (
                <li key={i} style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--ink-2)' }}>
                  <span>{a.t}</span>
                  <span className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>{a.m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

window.FounderDash = FounderDash;
