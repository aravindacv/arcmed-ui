export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand-mark">ARCMED</div>
            <div className="footer-brand-sub">
              Dual-Encoder Multimodal Framework for Explainable and Equitable
              Skin Lesion Diagnosis. npj Digital Medicine (under review).
            </div>
          </div>
          <div>
            <div className="footer-heading">Framework</div>
            {['DSEF Architecture','MONET Projection','XAI Suite','Fairness Evaluation'].map(l => (
              <span key={l} className="footer-link">{l}</span>
            ))}
          </div>
          <div>
            <div className="footer-heading">Research</div>
            {['Publications','Dataset (MILK10k)','GitHub Repository','HuggingFace Demo'].map(l => (
              <span key={l} className="footer-link">{l}</span>
            ))}
          </div>
          <div>
            <div className="footer-heading">Institution</div>
            {['MECIT Muscat','Contact team','Collaboration','Ethics & Governance'].map(l => (
              <span key={l} className="footer-link">{l}</span>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-copy">
            © 2026 ARCMED Research Team · MECIT, Muscat, Oman.
            For research purposes only — not approved for autonomous clinical use.
          </div>
          <div className="footer-badges">
            <span className="footer-badge">AUROC 0.9228</span>
            <span className="footer-badge">11 Classes</span>
            <span className="footer-badge">Bootstrap CI n=1000</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
