// Entity selection — live comparison across LLC / Corp / Fund / Foundation.

const EntitySelect = ({ onPick, goTo }) => {
  const [selected, setSelected] = useState('llc');
  const [compare, setCompare] = useState(['llc', 'corp']);
  const E = window.PD.entities;

  const sel = E.find(e => e.id === selected);

  const toggleCompare = (id) => {
    if (compare.includes(id)) setCompare(compare.filter(x => x !== id));
    else if (compare.length < 3) setCompare([...compare, id]);
  };

  return (
    <div className="page">
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 28 }}>
        <div>
          <div className="eyebrow">PHASE II · ENTITY REGISTRATION</div>
          <h1 className="h-display" style={{ fontSize: 44, margin: '8px 0 0' }}>Pick the vessel for your business.</h1>
          <p style={{ color: 'var(--ink-3)', maxWidth: 580, marginTop: 12 }}>
            Each entity type carries different governance, tax treatment, and reporting obligations.
            Compare up to three side-by-side.
          </p>
        </div>
        <button className="btn btn-ghost" onClick={() => goTo('founder')}>← Back to founder dashboard</button>
      </div>

      {/* Top selector strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 32 }}>
        {E.map(e => (
          <button
            key={e.id}
            onClick={() => setSelected(e.id)}
            style={{
              padding: 20,
              textAlign: 'left',
              border: '1px solid ' + (selected === e.id ? 'var(--ink)' : 'var(--line)'),
              background: selected === e.id ? 'var(--ink)' : 'var(--bg-elev)',
              color: selected === e.id ? 'var(--bg)' : 'var(--ink)',
              borderRadius: 'var(--r-lg)',
              transition: 'all .15s ease',
              cursor: 'pointer',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span className="eyebrow" style={{ color: selected === e.id ? 'oklch(0.75 0.05 200)' : 'var(--ink-3)' }}>{e.short}</span>
              <button
                onClick={(ev) => { ev.stopPropagation(); toggleCompare(e.id); }}
                style={{
                  fontSize: 10, fontFamily: 'var(--mono)', letterSpacing: '0.1em',
                  padding: '3px 8px',
                  background: compare.includes(e.id) ? 'var(--accent)' : 'transparent',
                  color: compare.includes(e.id) ? 'white' : (selected === e.id ? 'oklch(0.7 0.005 250)' : 'var(--ink-3)'),
                  border: '1px solid ' + (compare.includes(e.id) ? 'var(--accent)' : 'var(--line-2)'),
                  borderRadius: 4, cursor: 'pointer',
                }}
              >{compare.includes(e.id) ? 'COMPARING' : 'COMPARE'}</button>
            </div>
            <div style={{ fontFamily: 'var(--serif)', fontSize: 22, lineHeight: 1.1, marginTop: 14 }}>{e.name}</div>
            <div style={{ fontSize: 12, color: selected === e.id ? 'oklch(0.75 0.005 250)' : 'var(--ink-3)', marginTop: 8, fontStyle: 'italic', fontFamily: 'var(--serif)' }}>{e.tagline}</div>
          </button>
        ))}
      </div>

      {/* Detail + compare panel */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 32, alignItems: 'flex-start' }}>
        {/* Comparison table */}
        <div className="card" style={{ overflow: 'hidden' }}>
          <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div className="eyebrow">SIDE-BY-SIDE</div>
              <h3 style={{ margin: '4px 0 0', fontFamily: 'var(--serif)', fontSize: 22 }}>Comparing {compare.length} {compare.length === 1 ? 'type' : 'types'}</h3>
            </div>
            <span className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>UP TO 3</span>
          </div>

          <table className="tbl">
            <thead>
              <tr>
                <th></th>
                {compare.map(id => {
                  const e = E.find(x => x.id === id);
                  return <th key={id} style={{ minWidth: 160 }}>{e.name}</th>;
                })}
              </tr>
            </thead>
            <tbody>
              {[
                ['Ideal for', 'idealFor'],
                ['Members', 'members'],
                ['Governance', 'governance'],
                ['Taxation', 'taxation'],
                ['Capital', 'capital'],
                ['Default law', 'defaultLaw'],
                ['Filing fee', 'filingFee'],
                ['Filing timeline', 'timeline'],
              ].map(([label, key]) => (
                <tr key={key}>
                  <td style={{ color: 'var(--ink-3)', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</td>
                  {compare.map(id => {
                    const e = E.find(x => x.id === id);
                    return (
                      <td key={id} style={{ verticalAlign: 'top' }}>
                        {key === 'filingFee' ? <span className="mono">{usd(e.filingFee)}</span> : e[key]}
                      </td>
                    );
                  })}
                </tr>
              ))}
              <tr>
                <td style={{ color: 'var(--ink-3)', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Required docs</td>
                {compare.map(id => {
                  const e = E.find(x => x.id === id);
                  return (
                    <td key={id}>
                      <ul style={{ margin: 0, paddingLeft: 16, fontSize: 13, color: 'var(--ink-2)' }}>
                        {e.docs.map((d, i) => <li key={i} style={{ marginBottom: 2 }}>{d}</li>)}
                      </ul>
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Selected card detail */}
        <div className="card card-pad" style={{ position: 'sticky', top: 80 }}>
          <div className="eyebrow" style={{ color: 'var(--accent-ink)' }}>SELECTED</div>
          <h3 className="h-display" style={{ fontSize: 28, margin: '6px 0 4px' }}>{sel.name}</h3>
          <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', color: 'var(--ink-3)', fontSize: 15 }}>{sel.tagline}</div>

          <div style={{ display: 'flex', gap: 6, marginTop: 16, flexWrap: 'wrap' }}>
            <Pill kind="accent">{sel.timeline}</Pill>
            <Pill>{usd(sel.filingFee)} filing</Pill>
            <Pill>{sel.members}</Pill>
          </div>

          <hr className="hr-dashed"/>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13 }}>
            <Detail label="Best for"      v={sel.idealFor}/>
            <Detail label="Governance"    v={sel.governance}/>
            <Detail label="Taxation"      v={sel.taxation}/>
            <Detail label="Default law"   v={sel.defaultLaw}/>
          </div>

          <button
            className="btn btn-primary"
            style={{ marginTop: 24, width: '100%' }}
            onClick={() => onPick(sel.id)}
          >
            File a {sel.short} → <Icon name="arrow-right" size={14}/>
          </button>

          <div style={{ marginTop: 12, fontSize: 11, color: 'var(--ink-4)', textAlign: 'center', fontFamily: 'var(--mono)', letterSpacing: '0.08em' }}>
            YOU CAN CONVERT LATER · PRORATED FEES
          </div>
        </div>
      </div>
    </div>
  );
};

const Detail = ({ label, v }) => (
  <div>
    <div className="eyebrow" style={{ marginBottom: 4 }}>{label}</div>
    <div style={{ color: 'var(--ink)' }}>{v}</div>
  </div>
);

window.EntitySelect = EntitySelect;
