export default function Hero({ onStartDiagnosis }) {
  const classes = ['MEL','BCC','NV','AKIEC','SCCKA','BKL','DF','INF','MAL_OTH','VASC','BEN_OTH']
  const probs   = [0.164,0.138,0.112,0.098,0.091,0.087,0.072,0.068,0.058,0.063,0.049]

  return (
    <section className="hero" id="home">
      <div className="container hero-inner">
        <div>
          <div className="hero-label">
            <div className="hero-label-dot" />
            npj Digital Medicine · ARCMED V3
          </div>
          <h1 className="hero-title">
            AI-Powered<br/>
            <span>Skin Lesion</span><br/>
            Diagnosis
          </h1>
          <p className="hero-desc">
            Dual-encoder multimodal framework combining dermoscopic imaging
            with patient clinical data for explainable, equitable diagnosis
            across 11 disease classes.
          </p>
          <div className="hero-actions">
            <button className="btn btn-white" onClick={onStartDiagnosis}>
              Start diagnosis →
            </button>
            <a href="#about" className="btn btn-outline"
              style={{color:'rgba(255,255,255,.8)',borderColor:'rgba(255,255,255,.3)'}}
              onClick={e => { e.preventDefault();
                document.getElementById('about')?.scrollIntoView({behavior:'smooth'}) }}>
              Learn more
            </a>
          </div>
          <div className="hero-metrics">
            {[
              { val:'0.9228', label:'Macro AUROC' },
              { val:'11',     label:'Disease classes' },
              { val:'4',      label:'XAI methods' },
              { val:'FP1–5',  label:'Fairness eval' },
            ].map((m, i) => (
              <div key={i} style={{display:'flex',alignItems:'center',gap:'32px'}}>
                {i > 0 && <div style={{width:'1px',height:'36px',background:'rgba(255,255,255,.15)'}} />}
                <div className="hero-metric">
                  <div className="hero-metric-val">{m.val}</div>
                  <div className="hero-metric-label">{m.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-card">
          <div className="hero-card-title">Live inference preview</div>
          {classes.slice(0,6).map((cls, i) => (
            <div key={cls} className="auroc-row" style={{marginBottom:'10px'}}>
              <span style={{fontSize:'12px',fontWeight:'600',
                color: i===0 ? '#f87171' : 'rgba(255,255,255,.6)',minWidth:'72px'}}>
                {cls}
              </span>
              <div className="auroc-track">
                <div className="auroc-fill"
                  style={{width:`${probs[i]*100/.164*100}%`,
                    background: i===0 ? '#f87171' : '#5dcaa5',opacity: i===0?1:.7}} />
              </div>
              <span style={{fontSize:'12px',fontWeight:'600',
                color: i===0 ? '#f87171' : '#5dcaa5',minWidth:'42px',textAlign:'right'}}>
                {(probs[i]*100).toFixed(1)}%
              </span>
            </div>
          ))}
          <div className="hero-card-pred">
            <div className="hero-card-pred-label">Primary prediction</div>
            <div className="hero-card-pred-val">Basal Cell Carcinoma</div>
            <div style={{display:'flex',gap:'8px',marginTop:'10px',flexWrap:'wrap'}}>
              <span className="tag tag-danger">Malignant</span>
              <span className="tag tag-warn">Urgent referral</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
