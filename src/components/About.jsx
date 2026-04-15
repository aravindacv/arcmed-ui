const features = [
  {
    title: 'Dual-Stream Encoder Fusion (DSEF)',
    desc: 'Two parallel EfficientNet-B3 streams with a learnable attention gate that selectively weights diagnostically relevant spatial regions.',
    icon: 'layers',
  },
  {
    title: 'MONET Clinical Projection',
    desc: 'Seven patient-specific features (age, sex, site, duration, Fitzpatrick type, diameter, symptom) encoded into the visual latent space.',
    icon: 'clipboard',
  },
  {
    title: 'MONET Alignment Score (MAS)',
    desc: 'A novel explainability metric quantifying image-clinical coherence at inference time — the first such metric in dermatology AI.',
    icon: 'activity',
  },
  {
    title: 'Prototypical Head + Adaptive Router',
    desc: 'K=5 learned prototypes per class with a confidence-based router that dynamically balances prototype and standard classification pathways.',
    icon: 'cpu',
  },
]

function Icon({ type }) {
  const d = {
    layers:    <><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></>,
    clipboard: <><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></>,
    activity:  <><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></>,
    cpu:       <><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></>,
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {d[type]}
    </svg>
  )
}

const aurocs = [
  { cls:'VASC', val:0.9997 }, { cls:'DF',  val:0.9936 },
  { cls:'INF',  val:0.9855 }, { cls:'BCC', val:0.9632 },
  { cls:'AKIEC',val:0.9509 }, { cls:'NV',  val:0.9407 },
  { cls:'MEL',  val:0.8369 }, { cls:'BKL', val:0.6469 },
]

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="about-grid">
          <div>
            <div className="section-label">About ARCMED</div>
            <h2 className="section-title">
              Clinical-grade AI for dermatological diagnosis
            </h2>
            <p className="section-sub">
              ARCMED addresses three critical gaps in dermatology AI: the modality gap,
              the explainability gap, and the fairness gap — within a single unified
              architecture and evaluation protocol.
            </p>
            <div className="about-features">
              {features.map(f => (
                <div key={f.title} className="about-feature">
                  <div className="about-feature-icon"><Icon type={f.icon} /></div>
                  <div>
                    <div className="about-feature-title">{f.title}</div>
                    <div className="about-feature-desc">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="about-visual">
            <div className="about-visual-title">Per-class AUROC — validation set</div>
            {aurocs.map(a => (
              <div key={a.cls} className="auroc-row">
                <span className="auroc-cls">{a.cls}</span>
                <div className="auroc-track">
                  <div className="auroc-fill" style={{width:`${a.val*100}%`,
                    background: a.val > 0.95 ? '#5dcaa5' : a.val > 0.85 ? '#7dd3c0' : '#f9a870'}} />
                </div>
                <span className="auroc-val">{a.val.toFixed(4)}</span>
              </div>
            ))}
            <div style={{marginTop:'24px',paddingTop:'20px',borderTop:'1px solid rgba(255,255,255,.1)'}}>
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:'6px'}}>
                <span style={{fontSize:'13px',color:'rgba(255,255,255,.5)'}}>Macro AUROC</span>
                <span style={{fontSize:'18px',fontWeight:'800',color:'#5dcaa5'}}>0.9228</span>
              </div>
              <div style={{fontSize:'12px',color:'rgba(255,255,255,.35)'}}>
                95% CI [0.9119, 0.9328] · Bootstrap n=1000 · TRUE GT labels
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
