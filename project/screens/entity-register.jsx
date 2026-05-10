// Phase II — Entity registration multi-step form.

const EntityRegister = ({ entityType, onComplete, goTo }) => {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('Gridworks Labs');
  const [suffix, setSuffix] = useState('LLC');
  const [purpose, setPurpose] = useState('Software development and licensing of grid optimization tools.');
  const [framework, setFramework] = useState('us-de');
  const [agentMode, setAgentMode] = useState('service');
  const [docMode, setDocMode] = useState('generate');
  const [aocSigned, setAocSigned] = useState(false);

  const E = window.PD.entities.find(e => e.id === entityType) || window.PD.entities[0];
  const F = window.PD.frameworks;

  const steps = ['Name & purpose', 'Governing law', 'Registered agent', 'Articles', 'Entity AOC'];

  return (
    <div className="page">
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <div className="eyebrow">PHASE II · FILING — {E.name.toUpperCase()}</div>
          <h1 className="h-display" style={{ fontSize: 38, margin: '8px 0 0' }}>{name} {suffix}</h1>
        </div>
        <Stepper steps={steps} current={step}/>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 32, alignItems: 'flex-start' }}>
        <div className="card card-pad" style={{ padding: 36, minHeight: 540 }}>
          {step === 0 && <NameStep name={name} setName={setName} suffix={suffix} setSuffix={setSuffix} purpose={purpose} setPurpose={setPurpose} entity={E}/>}
          {step === 1 && <FrameworkStep value={framework} onChange={setFramework} frameworks={F}/>}
          {step === 2 && <AgentStep value={agentMode} onChange={setAgentMode}/>}
          {step === 3 && <ArticlesStep value={docMode} onChange={setDocMode} entity={E} name={name} suffix={suffix} framework={F.find(f => f.id === framework)?.name}/>}
          {step === 4 && <EntityAOCStep signed={aocSigned} onSign={() => setAocSigned(true)} name={name} suffix={suffix}/>}

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 36, paddingTop: 24, borderTop: '1px solid var(--line)' }}>
            <button className="btn btn-ghost" onClick={() => step > 0 ? setStep(step - 1) : goTo('entity-select')}>← Back</button>
            <button
              className="btn btn-primary"
              style={(step === 4 && !aocSigned) ? { opacity: 0.4, pointerEvents: 'none' } : {}}
              onClick={() => {
                if (step < 4) setStep(step + 1);
                else onComplete({ name, suffix, framework, agentMode, docMode });
              }}
            >
              {step === 4 ? 'File entity →' : 'Continue'} <Icon name="arrow-right" size={14}/>
            </button>
          </div>
        </div>

        <div style={{ position: 'sticky', top: 80, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Receipt
            title="Entity year-one"
            items={[
              { label: 'Filing fee', amount: 150 },
              { label: 'Registered agent', amount: agentMode === 'service' ? 150 : 0 },
              { label: 'Entity residency', amount: 130 },
              { label: 'Drafting service', amount: docMode === 'generate' ? 0 : 0 },
            ]}
          />
          <div className="card card-pad" style={{ background: 'var(--accent-soft)', borderColor: 'oklch(0.85 0.05 200)' }}>
            <div className="eyebrow" style={{ color: 'var(--accent-ink)', marginBottom: 8 }}>YOUR ENTITY IS A LEGAL PERSON</div>
            <p style={{ fontSize: 13, color: 'var(--accent-ink)', margin: 0 }}>
              In Próspera, your business has its own residency and signs its own AOC — separate from yours.
              That's why there's a second AOC step at the end.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ----- Step 0 ----- */
const NameStep = ({ name, setName, suffix, setSuffix, purpose, setPurpose, entity }) => {
  const suffixes = entity.id === 'llc' ? ['LLC', 'L.L.C.', 'Limited'] :
                   entity.id === 'corp' ? ['Inc.', 'Corp.', 'Corporation'] :
                   entity.id === 'fund' ? ['Fund I', 'Capital Partners', 'L.P.'] :
                   ['Foundation', 'Stiftung', 'Trust'];
  return (
    <>
      <h2 className="h-display" style={{ fontSize: 28, marginTop: 0 }}>Name & purpose.</h2>
      <p style={{ color: 'var(--ink-3)', maxWidth: 540 }}>
        Choose a unique trading name. We'll check availability against the Próspera Registry in real time.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 200px', gap: 12, marginTop: 24 }}>
        <Field2 label="Entity name">
          <div style={{ position: 'relative' }}>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)}/>
            <span style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)' }}>
              <Pill kind="success" dot>AVAILABLE</Pill>
            </span>
          </div>
        </Field2>
        <Field2 label="Suffix">
          <select className="select" value={suffix} onChange={(e) => setSuffix(e.target.value)}>
            {suffixes.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </Field2>
      </div>

      <Field2 label="Purpose statement" hint="One or two sentences. Próspera doesn't restrict business activity, but the registry record requires a description.">
        <textarea
          className="input"
          rows={3}
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
        />
      </Field2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
        <Field2 label="Fiscal year end">
          <select className="select" defaultValue="dec"><option value="dec">31 December</option><option value="mar">31 March</option><option value="jun">30 June</option></select>
        </Field2>
        <Field2 label="Reporting cadence">
          <select className="select" defaultValue="annual"><option value="annual">Annual</option><option value="semi">Semi-annual</option></select>
        </Field2>
        <Field2 label="Reporting currency">
          <select className="select" defaultValue="usd"><option value="usd">USD</option><option value="eur">EUR</option><option value="hnl">HNL</option></select>
        </Field2>
      </div>
    </>
  );
};

const Field2 = ({ label, children, hint }) => (
  <label className="field">
    <span className="field-label">{label}</span>
    {children}
    {hint && <span className="field-hint">{hint}</span>}
  </label>
);

/* ----- Step 1: governing law ----- */
const FrameworkStep = ({ value, onChange, frameworks }) => {
  const [search, setSearch] = useState('');
  const filtered = frameworks.filter(f => f.name.toLowerCase().includes(search.toLowerCase()));
  const selected = frameworks.find(f => f.id === value);

  return (
    <>
      <h2 className="h-display" style={{ fontSize: 28, marginTop: 0 }}>Elect a governing law.</h2>
      <p style={{ color: 'var(--ink-3)', maxWidth: 540 }}>
        This decides which legal system the Próspera Arbitration Center will apply to disputes,
        contracts, and corporate procedure for this entity.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginTop: 24 }}>
        <div>
          <div style={{ position: 'relative', marginBottom: 12 }}>
            <Icon name="search" size={14} stroke={2} />
            <input
              className="input"
              placeholder="Search 36 jurisdictions"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ paddingLeft: 36 }}
            />
            <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-3)' }}>
              <Icon name="search" size={14} stroke={2}/>
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, maxHeight: 380, overflowY: 'auto', paddingRight: 4 }}>
            {filtered.map(f => (
              <button
                key={f.id}
                onClick={() => onChange(f.id)}
                style={{
                  padding: '12px 14px',
                  textAlign: 'left',
                  border: '1px solid ' + (value === f.id ? 'var(--ink)' : 'var(--line)'),
                  background: value === f.id ? 'var(--bg-tint)' : 'var(--bg-elev)',
                  borderRadius: 'var(--r-sm)',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <div>
                  <div style={{ fontSize: 14, fontWeight: value === f.id ? 500 : 400 }}>{f.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>{f.region} · {f.tag}</div>
                </div>
                {f.popular && <Pill kind="accent">POPULAR</Pill>}
                {value === f.id && <Icon name="check" size={16} stroke={2.5}/>}
              </button>
            ))}
          </div>
        </div>

        <div className="card card-pad" style={{ background: 'var(--bg-tint)' }}>
          <div className="eyebrow" style={{ marginBottom: 8 }}>STAMPED ONTO YOUR FILING</div>
          <h3 className="h-display" style={{ fontSize: 26, margin: '8px 0' }}>{selected?.name}</h3>
          <div style={{ fontSize: 13, color: 'var(--ink-3)' }}>{selected?.region} · {selected?.tag}</div>

          <div style={{ marginTop: 18, padding: 16, background: 'var(--bg-elev)', borderRadius: 'var(--r-sm)', fontFamily: 'var(--serif)', fontSize: 14, lineHeight: 1.55 }}>
            <em>"This Entity hereby elects, in accordance with Article II of the Charter of Próspera,
            the laws of <strong>{selected?.name}</strong> to govern its corporate existence,
            internal affairs, and any contractual disputes administered by the Próspera Arbitration Center."</em>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16, fontSize: 12, color: 'var(--ink-3)', fontFamily: 'var(--mono)' }}>
            <span>EXCERPT · ARTICLE 1.3</span>
            <span>EDITABLE BY AMENDMENT</span>
          </div>
        </div>
      </div>
    </>
  );
};

/* ----- Step 2: agent ----- */
const AgentStep = ({ value, onChange }) => (
  <>
    <h2 className="h-display" style={{ fontSize: 28, marginTop: 0 }}>Appoint a registered agent.</h2>
    <p style={{ color: 'var(--ink-3)', maxWidth: 540 }}>
      Every Próspera entity needs an agent with a physical address in the zone to accept service of process.
      Use the Próspera service, or designate someone who lives in the ZEDE.
    </p>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 24 }}>
      <ResidencyCard
        active={value === 'service'} onClick={() => onChange('service')}
        title="Próspera Agent Service"
        sub="We accept and digitize all mail."
        bullets={['Same-day digital delivery', 'Compliance reminder system', 'Document storage included', 'Cancel anytime']}
        tag="$150/year"
      />
      <ResidencyCard
        active={value === 'self'} onClick={() => onChange('self')}
        title="Designate your own"
        sub="You or someone you trust, in-zone."
        bullets={['Must reside in Próspera', 'Provide name + ZEDE address', 'You arrange mail handling', 'No annual fee']}
      />
    </div>

    {value === 'self' && (
      <div className="card-flat" style={{ marginTop: 20, padding: 20 }}>
        <div className="eyebrow" style={{ marginBottom: 12 }}>AGENT DETAILS</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Field2 label="Agent's full name"><input className="input" placeholder="Esperanza Núñez" /></Field2>
          <Field2 label="Próspera Resident ID"><input className="input" placeholder="PR-12450-HN" /></Field2>
          <Field2 label="ZEDE address"><input className="input" placeholder="Beta Building, Suite 4C, Roatán" /></Field2>
          <Field2 label="Contact email"><input className="input" placeholder="agent@example.com" /></Field2>
        </div>
      </div>
    )}
  </>
);

/* ----- Step 3: articles ----- */
const ArticlesStep = ({ value, onChange, entity, name, suffix, framework }) => (
  <>
    <h2 className="h-display" style={{ fontSize: 28, marginTop: 0 }}>{entity.docs[0]}.</h2>
    <p style={{ color: 'var(--ink-3)', maxWidth: 540 }}>
      Generate clean default articles from your inputs, or upload your own already-prepared documents.
    </p>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 24 }}>
      <button
        onClick={() => onChange('generate')}
        style={{
          padding: 24, textAlign: 'left', borderRadius: 'var(--r-lg)',
          background: value === 'generate' ? 'var(--ink)' : 'var(--bg-elev)',
          color: value === 'generate' ? 'var(--bg)' : 'var(--ink)',
          border: '1px solid ' + (value === 'generate' ? 'var(--ink)' : 'var(--line)'),
        }}
      >
        <Icon name="sparkle" size={22} stroke={1.5}/>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 22, marginTop: 14 }}>Generate from template</div>
        <div style={{ fontSize: 13, color: value === 'generate' ? 'oklch(0.78 0.005 250)' : 'var(--ink-3)', marginTop: 6 }}>
          We assemble {entity.docs.join(', ')} from your inputs. Editable before filing.
        </div>
      </button>

      <button
        onClick={() => onChange('upload')}
        style={{
          padding: 24, textAlign: 'left', borderRadius: 'var(--r-lg)',
          background: value === 'upload' ? 'var(--ink)' : 'var(--bg-elev)',
          color: value === 'upload' ? 'var(--bg)' : 'var(--ink)',
          border: '1px solid ' + (value === 'upload' ? 'var(--ink)' : 'var(--line)'),
        }}
      >
        <Icon name="upload" size={22} stroke={1.5}/>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 22, marginTop: 14 }}>Upload your own</div>
        <div style={{ fontSize: 13, color: value === 'upload' ? 'oklch(0.78 0.005 250)' : 'var(--ink-3)', marginTop: 6 }}>
          Bring your own counsel-drafted articles. PDF or DOCX.
        </div>
      </button>
    </div>

    {value === 'generate' && (
      <div className="card-flat" style={{ marginTop: 20, padding: 24, fontFamily: 'var(--serif)', fontSize: 14, lineHeight: 1.6, color: 'var(--ink-2)', maxHeight: 240, overflow: 'auto' }}>
        <div className="eyebrow" style={{ marginBottom: 8, fontFamily: 'var(--mono)' }}>PREVIEW · ARTICLES OF ORGANIZATION</div>
        <p><strong>1. Name.</strong> The name of the limited liability company is <strong>{name} {suffix}</strong> (the "Company").</p>
        <p><strong>2. Jurisdiction.</strong> The Company is organized under the laws of the Próspera ZEDE,
          having elected <strong>{framework}</strong> as its governing legal framework pursuant to the Charter of Próspera, Article II.</p>
        <p><strong>3. Purpose.</strong> The Company is organized for the purpose of conducting any lawful business permitted under the elected governing law.</p>
        <p><strong>4. Duration.</strong> The Company shall have perpetual duration.</p>
        <p><strong>5. Registered Agent.</strong> The Company's initial registered agent shall be Próspera Agent Service, with address at the Beta Building, Roatán.</p>
        <p><strong>6. Members.</strong> The Company is initially member-managed. Initial members are listed in Schedule A, attached.</p>
      </div>
    )}

    {value === 'upload' && (
      <div className="card-flat" style={{ marginTop: 20, padding: 36, textAlign: 'center', borderStyle: 'dashed' }}>
        <Icon name="upload" size={28} stroke={1.4}/>
        <div style={{ fontSize: 15, marginTop: 12, fontWeight: 500 }}>Drag &amp; drop or browse</div>
        <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 4 }}>PDF or DOCX, up to 25MB</div>
      </div>
    )}
  </>
);

/* ----- Step 4: entity AOC ----- */
const EntityAOCStep = ({ signed, onSign, name, suffix }) => (
  <>
    <h2 className="h-display" style={{ fontSize: 28, marginTop: 0 }}>Sign the entity AOC.</h2>
    <p style={{ color: 'var(--ink-3)', maxWidth: 540 }}>
      Your business is a legal person. As its founder, you sign its Agreement of Coexistence on its behalf
      and pay its first-year residency fee.
    </p>

    <div style={{ marginTop: 28, padding: 28, background: 'var(--bg-tint)', border: '1px dashed var(--line-2)', borderRadius: 'var(--r-lg)', textAlign: 'center' }}>
      <div className="eyebrow">ENTITY · {suffix}</div>
      <div className="h-display" style={{ fontSize: 36, margin: '12px 0' }}>{name} {suffix}</div>
      <div style={{ fontSize: 13, color: 'var(--ink-3)' }}>
        ID: <span className="mono">PR-E-49281-08</span> · Filing: <span className="mono">22·MAR·2026</span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: 32, marginTop: 28, fontSize: 13, color: 'var(--ink-2)' }}>
        <span>✓ Articles drafted</span>
        <span>✓ Agent appointed</span>
        <span>✓ Residency fee escrowed</span>
      </div>

      {!signed ? (
        <button className="btn btn-accent btn-lg" style={{ marginTop: 28 }} onClick={onSign}>
          <Icon name="pen" size={14}/> Sign on behalf of {name} {suffix}
        </button>
      ) : (
        <div style={{ marginTop: 28, display: 'flex', justifyContent: 'center', gap: 12 }}>
          <span className="stamp" style={{ color: 'var(--gold)' }}>FILED</span>
          <span className="stamp" style={{ color: 'var(--accent)', transform: 'rotate(2deg)' }}>AOC ✓</span>
          <span className="stamp" style={{ color: 'var(--success)', transform: 'rotate(-2deg)' }}>RESIDENT</span>
        </div>
      )}
    </div>
  </>
);

window.EntityRegister = EntityRegister;
window.ResidencyCard = ResidencyCard;
