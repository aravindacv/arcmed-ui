export default function Stats() {
  return (
    <div className="stats">
      <div className="container">
        <div className="stats-grid">
          {[
            { val:'0.9228', label:'Macro AUROC (95% CI 0.9119–0.9328)' },
            { val:'1,048',  label:'Validation samples — true GT labels' },
            { val:'0.1277', label:'Fitzpatrick fairness gap' },
            { val:'315ms',  label:'Average inference latency (CPU)' },
          ].map((s, i) => (
            <div key={i} className="stat-item">
              <div className="stat-val">{s.val}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
