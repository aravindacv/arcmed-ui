import { useState, useRef } from 'react'

const API_URL = 'https://conflicts-galaxy-titled-redhead.trycloudflare.com'
const CLASSES  = ['AKIEC','BCC','BEN_OTH','BKL','DF','INF','MAL_OTH','MEL','NV','SCCKA','VASC']
const CLASS_FULL = {
  AKIEC:'Actinic Keratosis / IEC', BCC:'Basal Cell Carcinoma',
  BEN_OTH:'Benign Other', BKL:'Benign Keratosis-like',
  DF:'Dermatofibroma', INF:'Inflammatory Lesion', MAL_OTH:'Malignant Other',
  MEL:'Melanoma', NV:'Melanocytic Nevi', SCCKA:'Squamous Cell Carcinoma / KA',
  VASC:'Vascular Lesion',
}
const MALIGNANT  = new Set(['MEL','BCC','AKIEC','SCCKA','MAL_OTH'])
const CLS_COLORS = {
  MEL:'#c0392b',BCC:'#e67e22',AKIEC:'#d35400',SCCKA:'#c0392b',MAL_OTH:'#922b21',
  NV:'#1e7e4e',BKL:'#27ae60',BEN_OTH:'#1a9e6e',DF:'#2471a3',INF:'#7d3c98',VASC:'#515a5a'
}
const SITES    = ['Scalp','Face','Neck','Chest','Back','Abdomen','Upper limb','Lower limb','Hands / Feet','Genital','Other']
const SYMPTOMS = ['None','Itching','Bleeding','Pain','Colour change']
const FP_COLORS = ['#f5deb3','#deb887','#c8a068','#8b6343','#4a2c0a']
const FP_LABELS = ['Type I — Very light','Type II — Light','Type III — Medium','Type IV — Olive','Type V — Brown / dark']

export default function DiagnosisTool({ onBack }) {
  const [step,     setStep]     = useState('input')
  const [clinImg,  setClinImg]  = useState(null)
  const [dermImg,  setDermImg]  = useState(null)
  const [clinPrev, setClinPrev] = useState(null)
  const [dermPrev, setDermPrev] = useState(null)
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState(null)
  const [results,  setResults]  = useState(null)
  const [mode,     setMode]     = useState('auroc')
  const [meta, setMeta] = useState({
    age:55, sex:0, site:2, duration:6, fitzpatrick:3, diameter:8, symptom:0
  })
  const clinRef = useRef(); const dermRef = useRef()

  function handleFile(file, type) {
    if (!file || !file.type.startsWith('image/')) return
    const url = URL.createObjectURL(file)
    if (type === 'clin') { setClinImg(file); setClinPrev(url) }
    else                 { setDermImg(file); setDermPrev(url) }
  }

  async function run() {
    if (!clinImg || !dermImg) {
      setError('Both images are required — please upload a clinical and dermoscopic image pair.')
      return
    }
    setError(null); setLoading(true)
    const form = new FormData()
    form.append('clinical_image', clinImg)
    form.append('dermoscopic_image', dermImg)
    Object.entries({ mode, ...meta }).forEach(([k,v]) => form.append(k, v))
    try {
      const res  = await fetch(`${API_URL}/predict`, { method:'POST', body:form })
      if (!res.ok) throw new Error(`Server error ${res.status}`)
      const data = await res.json()
      setResults({ ...data, clinPrev, dermPrev, ts: new Date().toLocaleString() })
      setStep('results')
    } catch(e) {
      setError(`Connection failed: ${e.message}`)
    } finally { setLoading(false) }
  }

  const masColor = results
    ? results.mas.score >= 0.7 ? '#1a7a46'
    : results.mas.score >= 0.3 ? '#b7700d' : '#b83232'
    : '#888'

  return (
    <div className="tool-page">
      <div className="tool-topbar">
        <div style={{display:'flex',alignItems:'center',gap:'14px'}}>
          <button className="btn btn-outline" style={{padding:'8px 16px',fontSize:'13px'}}
            onClick={step==='results' ? () => setStep('input') : onBack}>
            ← {step==='results' ? 'New diagnosis' : 'Back to home'}
          </button>
          <div className="tool-title">
            {step === 'input' ? 'New diagnosis' : 'Diagnosis results'}
          </div>
          <span className="tool-badge">ARCMED V3</span>
        </div>
        <div style={{display:'flex',alignItems:'center',gap:'16px'}}>
          {step === 'input' && (
            <>
              <div className="mode-toggle">
                <button className={`mode-btn ${mode==='auroc'?'active':''}`}
                  onClick={() => setMode('auroc')}>Primary</button>
                <button className={`mode-btn ${mode==='rare'?'active':''}`}
                  onClick={() => setMode('rare')}>Minority boost</button>
              </div>
              <button className="btn btn-primary" onClick={run} disabled={loading}
                style={{padding:'10px 22px'}}>
                {loading ? 'Analysing…' : 'Run analysis'}
              </button>
            </>
          )}
          {step === 'results' && (
            <button className="btn btn-primary" onClick={() => {
              setStep('input'); setResults(null); setClinImg(null);
              setDermImg(null); setClinPrev(null); setDermPrev(null);
            }} style={{padding:'10px 22px'}}>
              New diagnosis
            </button>
          )}
        </div>
      </div>

      <div className="tool-body">
        {step === 'input' && (
          <>
            {error && <div className="error-box">{error}</div>}

            <div className="tool-panel">
              <div className="tool-panel-header">
                <div>
                  <div className="tool-panel-title">Image input</div>
                  <div className="tool-panel-sub">Upload clinical close-up and dermoscopic image pair</div>
                </div>
                <div className="tool-panel-step">Step 1 of 2</div>
              </div>
              <div className="tool-panel-body">
                <div className="upload-grid">
                  {[
                    { label:'Clinical image',    type:'clin', prev:clinPrev, ref:clinRef },
                    { label:'Dermoscopic image', type:'derm', prev:dermPrev, ref:dermRef },
                  ].map(({ label, type, prev, ref }) => (
                    <div key={type}>
                      <div className="upload-col-label">{label}</div>
                      <div className={`upload-zone ${prev?'filled':''}`}
                        onClick={() => ref.current.click()}
                        onDragOver={e => e.preventDefault()}
                        onDrop={e => { e.preventDefault(); handleFile(e.dataTransfer.files[0], type) }}>
                        <input type="file" accept="image/*" ref={ref} style={{display:'none'}}
                          onChange={e => handleFile(e.target.files[0], type)} />
                        {prev
                          ? <img src={prev} alt={label} className="upload-preview" />
                          : <>
                              <div className="upload-icon">
                                <svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>
                              </div>
                              <div className="upload-text">{label}</div>
                              <div className="upload-hint">Click or drag & drop · JPG / PNG</div>
                            </>
                        }
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="tool-panel">
              <div className="tool-panel-header">
                <div>
                  <div className="tool-panel-title">Patient metadata</div>
                  <div className="tool-panel-sub">MONET 7-feature clinical vector</div>
                </div>
                <div className="tool-panel-step">Step 2 of 2</div>
              </div>
              <div className="tool-panel-body" style={{display:'flex',flexDirection:'column',gap:'22px'}}>
                <div className="meta-grid">
                  {[
                    { key:'age',      label:'Patient age (years)',      type:'number', min:1, max:110 },
                    { key:'duration', label:'Symptom duration (months)',type:'number', min:0, max:360 },
                    { key:'diameter', label:'Lesion diameter (mm)',     type:'number', min:0.1, max:200, step:0.1 },
                  ].map(f => (
                    <div key={f.key} className="meta-field">
                      <label>{f.label}</label>
                      <input type={f.type} min={f.min} max={f.max} step={f.step||1}
                        value={meta[f.key]}
                        onChange={e => setMeta({...meta,[f.key]:+e.target.value})} />
                    </div>
                  ))}
                  <div className="meta-field">
                    <label>Biological sex</label>
                    <select value={meta.sex} onChange={e => setMeta({...meta,sex:+e.target.value})}>
                      <option value={0}>Male</option><option value={1}>Female</option>
                    </select>
                  </div>
                  <div className="meta-field">
                    <label>Lesion anatomical site</label>
                    <select value={meta.site} onChange={e => setMeta({...meta,site:+e.target.value})}>
                      {SITES.map((s,i) => <option key={i} value={i}>{s}</option>)}
                    </select>
                  </div>
                  <div className="meta-field">
                    <label>Symptom type</label>
                    <select value={meta.symptom} onChange={e => setMeta({...meta,symptom:+e.target.value})}>
                      {SYMPTOMS.map((s,i) => <option key={i} value={i}>{s}</option>)}
                    </select>
                  </div>
                </div>
                <div className="meta-field">
                  <label>Fitzpatrick phototype</label>
                  <div className="fp-row">
                    {FP_COLORS.map((c,i) => (
                      <div key={i} className={`fp-swatch ${meta.fitzpatrick===i+1?'active':''}`}
                        style={{background:c}} title={FP_LABELS[i]}
                        onClick={() => setMeta({...meta,fitzpatrick:i+1})} />
                    ))}
                    <span className="fp-desc">{FP_LABELS[meta.fitzpatrick-1]}</span>
                  </div>
                </div>
              </div>
            </div>

            <button className="run-btn" onClick={run} disabled={loading}>
              {loading ? 'Running ARCMED analysis…' : 'Run ARCMED analysis →'}
            </button>
            <div className="disclaimer">
              ARCMED is a research-grade clinical decision support tool.
              All predictions must be reviewed by a qualified dermatologist before any clinical action is taken.
            </div>
          </>
        )}

        {step === 'results' && results && (() => {
          const { prediction, top5, all_probs, mas, metadata } = results
          const masDash   = 138
          const masOffset = masDash - ((mas.score + 1) / 2) * masDash

          return (
            <>
              <div className="tool-panel">
                <div className="tool-panel-header">
                  <div className="tool-panel-title">Primary diagnosis</div>
                  <div style={{fontSize:'12px',color:'var(--text-3)'}}>
                    {results.ts} · FP{metadata.fitzpatrick} · {metadata.latency_ms}ms
                  </div>
                </div>
                <div className="tool-panel-body">
                  <div className={`result-banner ${prediction.is_malignant?'mal':'ben'}`}>
                    <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:'14px'}}>
                      <div>
                        <div className="result-name">{prediction.full_name}</div>
                        <div className="result-code">{prediction.class}</div>
                      </div>
                      <div style={{textAlign:'right'}}>
                        <div className="result-prob"
                          style={{color:prediction.is_malignant?'var(--danger)':'var(--success)'}}>
                          {(prediction.probability*100).toFixed(1)}%
                        </div>
                        <div style={{fontSize:'12px',color:'var(--text-3)'}}>confidence</div>
                      </div>
                    </div>
                    <div style={{display:'flex',gap:'8px',flexWrap:'wrap'}}>
                      <span className={`tag ${prediction.is_malignant?'tag-danger':'tag-ok'}`}>
                        {prediction.is_malignant ? 'Malignant' : 'Benign'}
                      </span>
                      <span className={`tag ${prediction.urgency==='HIGH'?'tag-warn':'tag-info'}`}>
                        {prediction.urgency==='HIGH' ? 'Urgent referral recommended' : 'Routine follow-up'}
                      </span>
                      <span className="tag tag-green">FP{metadata.fitzpatrick}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="results-two-col">
                <div className="tool-panel">
                  <div className="tool-panel-header"><div className="tool-panel-title">Input images</div></div>
                  <div className="tool-panel-body">
                    <div className="img-pair-grid">
                      {[{src:results.clinPrev,label:'Clinical'},{src:results.dermPrev,label:'Dermoscopic'}].map(i => (
                        <div key={i.label} className="img-pair-item">
                          <img src={i.src} alt={i.label} />
                          <span>{i.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{display:'flex',flexDirection:'column',gap:'20px'}}>
                  <div className="tool-panel">
                    <div className="tool-panel-header"><div className="tool-panel-title">MONET alignment score</div></div>
                    <div className="tool-panel-body">
                      <div className="mas-ring-box">
                        <svg width="64" height="64" viewBox="0 0 52 52" style={{flexShrink:0}}>
                          <circle cx="26" cy="26" r="22" fill="none" stroke="#e8f0ec" strokeWidth="5"/>
                          <circle cx="26" cy="26" r="22" fill="none" stroke={masColor} strokeWidth="5"
                            strokeDasharray={`${masDash} ${masDash}`} strokeDashoffset={masOffset}
                            strokeLinecap="round" transform="rotate(-90 26 26)"/>
                          <text x="26" y="30" textAnchor="middle" fontSize="11"
                            fontWeight="700" fill={masColor}>{mas.score.toFixed(2)}</text>
                        </svg>
                        <div>
                          <div className="mas-verdict" style={{color:masColor}}>
                            {mas.score>=0.7?'Strong alignment':mas.score>=0.3?'Moderate alignment':'Weak alignment'}
                          </div>
                          <div className="mas-desc">{mas.label}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="tool-panel">
                    <div className="tool-panel-header"><div className="tool-panel-title">Session details</div></div>
                    <div className="tool-panel-body">
                      <table className="session-table">
                        <tbody>
                          <tr><td>Mode</td><td>{metadata.mode==='auroc'?'Primary':'Minority boost'}</td></tr>
                          <tr><td>Fitzpatrick</td><td>FP{metadata.fitzpatrick}</td></tr>
                          <tr><td>Latency</td><td>{metadata.latency_ms} ms</td></tr>
                          <tr><td>Epoch</td><td>59</td></tr>
                          <tr><td>AUROC</td><td>0.8400</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>

              <div className="tool-panel">
                <div className="tool-panel-header">
                  <div className="tool-panel-title">Differential diagnosis — top 5</div>
                </div>
                <div className="tool-panel-body">
                  <div className="top5-list">
                    {top5.map((item,i) => (
                      <div key={item.class} className={`top5-row ${i===0?'top':''}`}>
                        <div className="top5-num">#{i+1}</div>
                        <div className="top5-info">
                          <div className="top5-nm">
                            {item.full_name}
                            <span style={{fontSize:'11px',color:'var(--text-3)',marginLeft:'8px'}}>{item.class}</span>
                          </div>
                          <div className="top5-track">
                            <div className="top5-fill" style={{width:`${(item.probability*100).toFixed(1)}%`,
                              background:CLS_COLORS[item.class]||'#888'}} />
                          </div>
                        </div>
                        <div className="top5-right">
                          <div className="top5-pct">{(item.probability*100).toFixed(1)}%</div>
                          <div style={{display:'flex',gap:'4px',flexWrap:'wrap',justifyContent:'flex-end',marginTop:'4px'}}>
                            {item.is_malignant && <span className="tag tag-danger" style={{fontSize:'10px',padding:'2px 8px'}}>Malignant</span>}
                            {item.flagged      && <span className="tag tag-warn"   style={{fontSize:'10px',padding:'2px 8px'}}>Flagged</span>}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="tool-panel">
                <div className="tool-panel-header">
                  <div className="tool-panel-title">All 11 class probabilities</div>
                </div>
                <div className="tool-panel-body">
                  <div className="prob-bar-list">
                    {Object.entries(all_probs).sort(([,a],[,b])=>b-a).map(([cls,prob]) => (
                      <div key={cls} className="prob-bar-row">
                        <span className={`prob-bar-cls ${MALIGNANT.has(cls)?'mal':''}`}>{cls}</span>
                        <div className="prob-bar-track">
                          <div className="prob-bar-fill" style={{width:`${(prob*100).toFixed(1)}%`,
                            background:CLS_COLORS[cls]||'#888'}} />
                        </div>
                        <span className="prob-bar-pct">{(prob*100).toFixed(1)}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="disclaimer">
                This result is generated by ARCMED V3, a research-grade AI system.
                It is intended to assist, not replace, clinical judgement.
                All findings must be reviewed by a qualified dermatologist before any clinical decision is made.
              </div>
            </>
          )
        })()}
      </div>
    </div>
  )
}
