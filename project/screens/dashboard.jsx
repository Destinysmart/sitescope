// Main dashboard — post-incorporation. Shows entities, filings, residency, billing.

const Dashboard = ({ goTo, entityName = 'Gridworks Labs LLC', framework = 'Delaware General Corp Law' }) => {
  const f = window.PD.founder;

  return (
    <div className="page">
      {/* Title row */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 32 }}>
        <div>
          <div className="eyebrow">DASHBOARD · {f.name.toUpperCase()}</div>
          <h1 className="h-display" style={{ fontSize: 44, margin: '8px 0 0' }}>
            Everything is in <span className="serif-i">good standing.</span>
          </h1>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-secondary"><Icon name="bell" size={14}/> 3 reminders</button>
          <button className="btn btn-primary" onClick={() => goTo('entity-select')}>+ New entity</button>
        </div>
      </div>

      {/* KPI strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }}>
        {[
          { eyebrow: 'ENTITIES',          v: '1', s: '0 pending filings' },
          { eyebrow: 'NEXT FILING',       v: '14d', s: 'Annual report · 15 Jan' },
          { eyebrow: 'ANNUAL BURN',       v: '$670', s: 'Across founder + entity' },
          { eyebrow: 'RESIDENCY',         v: 'GOOD', s: 'Renews 14·MAR·2027' },
        ].map((k, i) => (
          <div key={i} className="card card-pad">
            <div className="eyebrow">{k.eyebrow}</div>
            <div className="h-display" style={{ fontSize: 36, marginTop: 8 }}>{k.v}</div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 4 }}>{k.s}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 24, alignItems: 'flex-start' }}>
        {/* Entities */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card" style={{ overflow: 'hidden' }}>
            <div style={{ padding: '18px 24px', borderBottom: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div className="eyebrow">YOUR ENTITIES</div>
                <h3 style={{ fontFamily: 'var(--serif)', fontSize: 22, margin: '4px 0 0' }}>1 active · 0 dissolved</h3>
              </div>
              <button className="btn btn-ghost btn-sm">View all <Icon name="arrow-right" size={12}/></button>
            </div>

            {/* Entity card */}
            <div style={{ padding: 24, display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 24, borderBottom: '1px solid var(--line)' }}>
              {/* Entity passport */}
              <div style={{
                background: 'var(--ink)', color: 'var(--bg)',
                borderRadius: 'var(--r-lg)', padding: 22,
                position: 'relative', overflow: 'hidden',
                backgroundImage: 'radial-gradient(circle at 90% 100%, oklch(0.42 0.085 200 / 0.4) 0%, transparent 50%)',
              }}>
                <div className="eyebrow" style={{ color: 'oklch(0.7 0.05 200)' }}>ENTITY · LLC</div>
                <div className="h-display" style={{ fontSize: 24, marginTop: 10, lineHeight: 1.1 }}>{entityName}</div>
                <div style={{ fontSize: 11, color: 'oklch(0.7 0.005 250)', marginTop: 16, fontFamily: 'var(--mono)', letterSpacing: '0.06em' }}>
                  PR-E-49281-08 · Filed 22·MAR·2026
                </div>
                <hr style={{ border: 0, borderTop: '1px dashed oklch(1 0 0 / 0.15)', margin: '14px 0' }}/>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 11 }}>
                  <Slot k="Law" v={framework}/>
                  <Slot k="Agent" v="Próspera Service"/>
                  <Slot k="Insured" v="$1M / Allianz"/>
                  <Slot k="Standing" v="Good"/>
                </div>

                <div style={{ position: 'absolute', bottom: 14, right: 14 }}>
                  <span className="stamp" style={{ borderColor: 'oklch(0.7 0.05 200)', color: 'oklch(0.7 0.05 200)' }}>FILED</span>
                </div>
              </div>

              {/* Detail / actions */}
              <div>
                <h3 className="h-display" style={{ fontSize: 26, margin: 0 }}>{entityName}</h3>
                <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 4 }}>
                  Software development & licensing · Member-managed · 1 member (you)
                </div>

                <div style={{ display: 'flex', gap: 6, marginTop: 14, flexWrap: 'wrap' }}>
                  <Pill kind="success" dot>ACTIVE</Pill>
                  <Pill kind="accent">{framework}</Pill>
                  <Pill>Insured</Pill>
                  <Pill>1 member</Pill>
                </div>

                <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
                  <button className="btn btn-secondary btn-sm" style={{ justifyContent: 'flex-start' }}><Icon name="doc" size={14}/> Documents (8)</button>
                  <button className="btn btn-secondary btn-sm" style={{ justifyContent: 'flex-start' }}><Icon name="briefcase" size={14}/> Add member</button>
                  <button className="btn btn-secondary btn-sm" style={{ justifyContent: 'flex-start' }}><Icon name="scale" size={14}/> Amend articles</button>
                  <button className="btn btn-secondary btn-sm" style={{ justifyContent: 'flex-start' }}><Icon name="wallet" size={14}/> Issue invoice</button>
                </div>
              </div>
            </div>

            {/* Inline 'add another entity' row */}
            <button
              onClick={() => goTo('entity-select')}
              style={{
                width: '100%', padding: '20px 24px', textAlign: 'left',
                background: 'transparent', color: 'var(--ink-3)',
                fontSize: 14,
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                cursor: 'pointer',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Icon name="plus" size={14}/> Register another entity under {f.name.split(' ')[0]}
              </span>
              <span className="mono" style={{ fontSize: 11 }}>FROM $410</span>
            </button>
          </div>

          {/* Filings timeline */}
          <div className="card card-pad">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 18 }}>
              <div>
                <div className="eyebrow">UPCOMING FILINGS</div>
                <h3 style={{ fontFamily: 'var(--serif)', fontSize: 22, margin: '4px 0 0' }}>Next 12 months</h3>
              </div>
              <span className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>AUTOPILOT · ON</span>
            </div>

            {/* Horizontal timeline */}
            <div style={{ position: 'relative', paddingTop: 24, paddingBottom: 8 }}>
              <div style={{ position: 'absolute', left: 0, right: 0, top: 32, height: 1, borderTop: '1px dashed var(--line-2)' }}/>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                {[
                  { d: '15·JAN', label: 'Annual report',   pct: 0,    state: 'next', days: 'in 14 days' },
                  { d: '14·MAR', label: 'Founder renewal', pct: 16,   state: 'auto', days: 'in 72 days' },
                  { d: '31·MAR', label: 'Tax disclosure',  pct: 22,   state: 'auto', days: 'in 89 days' },
                  { d: '30·JUN', label: 'Insurance',       pct: 47,   state: 'auto', days: 'in 180 days' },
                  { d: '30·SEP', label: 'AOC renewal',     pct: 72,   state: 'auto', days: 'in 272 days' },
                ].map((f, i) => (
                  <div key={i} style={{ textAlign: 'center', flex: 1, position: 'relative' }}>
                    <div style={{
                      width: 14, height: 14, borderRadius: '50%',
                      background: f.state === 'next' ? 'var(--accent)' : 'var(--bg)',
                      border: '2px solid ' + (f.state === 'next' ? 'var(--accent)' : 'var(--line-strong)'),
                      margin: '0 auto 10px', position: 'relative', zIndex: 1,
                    }}/>
                    <div className="mono" style={{ fontSize: 10, letterSpacing: '0.08em', color: 'var(--ink-3)' }}>{f.d}</div>
                    <div style={{ fontSize: 13, marginTop: 4, fontWeight: 500 }}>{f.label}</div>
                    <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>{f.days}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Documents */}
          <div className="card" style={{ overflow: 'hidden' }}>
            <div style={{ padding: '18px 24px', borderBottom: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div className="eyebrow">DOCUMENT VAULT</div>
                <h3 style={{ fontFamily: 'var(--serif)', fontSize: 22, margin: '4px 0 0' }}>8 sealed</h3>
              </div>
              <button className="btn btn-ghost btn-sm">+ Upload</button>
            </div>
            <table className="tbl">
              <thead>
                <tr>
                  <th>Document</th>
                  <th>Filed</th>
                  <th>Owner</th>
                  <th>Hash</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {[
                  { d: 'Articles of Organization',         f: '22·MAR·2026', o: 'Entity', h: '0x9f2c…ae71' },
                  { d: 'Operating Agreement',              f: '22·MAR·2026', o: 'Entity', h: '0x4e88…12bb' },
                  { d: 'Entity Agreement of Coexistence',  f: '22·MAR·2026', o: 'Entity', h: '0xb2a1…f0c4' },
                  { d: 'Registered Agent Designation',     f: '22·MAR·2026', o: 'Entity', h: '0x7d3c…a9e2' },
                  { d: 'Insurance Binder · Allianz',       f: '23·MAR·2026', o: 'Entity', h: '0x1a55…44de' },
                  { d: 'Founder Agreement of Coexistence', f: '14·MAR·2026', o: 'Founder', h: '0x66ff…ab10' },
                  { d: 'KYC Verification Token',           f: '14·MAR·2026', o: 'Founder', h: '0x9912…5da7' },
                  { d: 'Background Check Report',          f: '14·MAR·2026', o: 'Founder', h: '0x33aa…8c2e' },
                ].map((r, i) => (
                  <tr key={i}>
                    <td style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <Icon name="doc" size={14} stroke={1.4}/> {r.d}
                    </td>
                    <td className="mono" style={{ fontSize: 12, color: 'var(--ink-3)' }}>{r.f}</td>
                    <td><Pill>{r.o}</Pill></td>
                    <td className="mono" style={{ fontSize: 12, color: 'var(--ink-3)' }}>{r.h}</td>
                    <td style={{ textAlign: 'right' }}><button className="btn btn-ghost btn-sm">Open</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Founder card */}
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: 22, background: 'var(--bg-tint)', borderBottom: '1px dashed var(--line)' }}>
              <div className="eyebrow" style={{ color: 'var(--accent-ink)' }}>FOUNDER · DIGITAL RESIDENT</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 12 }}>
                <Avatar initials={f.initials} size={48}/>
                <div>
                  <div className="h-display" style={{ fontSize: 22 }}>{f.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>PR-49281-MX · Renews 14·MAR·2027</div>
                </div>
              </div>
            </div>
            <div style={{ padding: '14px 22px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '6px 0' }}>
                <span style={{ color: 'var(--ink-3)' }}>Standing</span>
                <Pill kind="success" dot>GOOD</Pill>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '6px 0' }}>
                <span style={{ color: 'var(--ink-3)' }}>2FA</span>
                <span>Hardware key</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '6px 0' }}>
                <span style={{ color: 'var(--ink-3)' }}>Linked entities</span>
                <span>1</span>
              </div>
            </div>
          </div>

          {/* Reminders */}
          <div className="card card-pad">
            <div className="eyebrow" style={{ marginBottom: 12 }}>REMINDERS</div>
            {[
              { i: 'calendar', t: 'Annual report due in 14 days', s: 'Auto-prepared. You confirm.', tone: 'warn' },
              { i: 'shield',   t: 'Insurance binder activates 22·MAR', s: 'Allianz · paid · pending start' },
              { i: 'pen',      t: 'Co-founder invitation pending',  s: 'Sent to alex@gridworks.io · 2 days ago' },
            ].map((r, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, padding: '12px 0', borderTop: i > 0 ? '1px dashed var(--line)' : 0 }}>
                <div style={{ width: 32, height: 32, borderRadius: 'var(--r-sm)', background: r.tone === 'warn' ? 'var(--warn-soft)' : 'var(--bg-tint)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                  <Icon name={r.i} size={14} stroke={1.5}/>
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{r.t}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>{r.s}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Activity feed */}
          <div className="card card-pad">
            <div className="eyebrow" style={{ marginBottom: 12 }}>RECENT ACTIVITY</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13 }}>
              {[
                { t: 'Insurance binder issued', m: '4 hours ago', e: 'Entity' },
                { t: 'Articles filed to Registry', m: '4 hours ago', e: 'Entity' },
                { t: 'Entity AOC sealed', m: '4 hours ago', e: 'Entity' },
                { t: 'Próspera Service appointed as agent', m: '5 hours ago', e: 'Entity' },
                { t: 'Founder residency activated', m: 'yesterday', e: 'Founder' },
              ].map((a, i) => (
                <li key={i} style={{ display: 'flex', gap: 10 }}>
                  <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--accent)', marginTop: 8, flexShrink: 0 }}/>
                  <div style={{ flex: 1, display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <div>
                      <div style={{ color: 'var(--ink)' }}>{a.t}</div>
                      <div style={{ fontSize: 11, color: 'var(--ink-4)', fontFamily: 'var(--mono)', letterSpacing: '0.06em' }}>{a.e.toUpperCase()} · {a.m}</div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

const Slot = ({ k, v }) => (
  <div>
    <div className="mono" style={{ fontSize: 8, letterSpacing: '0.16em', color: 'oklch(0.7 0.005 250)', textTransform: 'uppercase' }}>{k}</div>
    <div style={{ marginTop: 2, color: 'var(--bg)' }}>{v}</div>
  </div>
);

window.Dashboard = Dashboard;
