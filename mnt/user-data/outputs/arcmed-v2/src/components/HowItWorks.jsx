const steps = [
  {
    num: '01',
    title: 'Upload image pair',
    desc: 'Upload a clinical close-up and a dermoscopic image of the lesion. Both modalities are required for full multimodal inference.',
  },
  {
    num: '02',
    title: 'Enter patient metadata',
    desc: 'Provide the 7 MONET clinical features: age, sex, lesion site, duration, Fitzpatrick phototype, diameter, and symptom type.',
  },
  {
    num: '03',
    title: 'ARCMED inference',
    desc: 'The dual-stream encoder fuses visual and clinical features. The adaptive router selects between prototype and standard pathways.',
  },
  {
    num: '04',
    title: 'Review results & XAI',
    desc: 'Receive 11-class probabilities, MONET Alignment Score, urgency flag, and differential diagnosis ranked by confidence.',
  },
]

export default function HowItWorks() {
  return (
    <section className="how section" id="how">
      <div className="container">
        <div style={{textAlign:'center'}}>
          <div className="section-label">How it works</div>
          <h2 className="section-title">Four steps to AI-assisted diagnosis</h2>
          <p className="section-sub" style={{margin:'0 auto'}}>
            From image upload to structured clinical output in under 500 milliseconds.
          </p>
        </div>
        <div className="how-grid">
          {steps.map((s, i) => (
            <div key={i} className="how-step">
              <div className="how-step-num">{s.num}</div>
              <div className="how-step-title">{s.title}</div>
              <div className="how-step-desc">{s.desc}</div>
              {i < steps.length - 1 && <div className="how-step-connector" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
