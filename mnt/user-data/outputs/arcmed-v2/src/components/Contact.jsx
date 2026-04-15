import { useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div>
            <div className="section-label">Contact us</div>
            <h2 className="section-title">Get in touch</h2>
            <p className="section-sub">
              Interested in deploying ARCMED at your institution or collaborating
              on research? We welcome enquiries from hospitals, clinics, and academic partners.
            </p>
            <div className="contact-info">
              {[
                { icon:'map', label:'Institution', val:'Middle East College of Information Technology, Muscat, Oman' },
                { icon:'mail', label:'Email', val:'aravinda@mecit.edu.om' },
                { icon:'book', label:'Publication', val:'npj Digital Medicine (under review)' },
                { icon:'code', label:'GitHub', val:'github.com/aravindacv/arcmed' },
              ].map(item => (
                <div key={item.label} className="contact-item">
                  <div className="contact-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      {item.icon === 'map'  && <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></>}
                      {item.icon === 'mail' && <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>}
                      {item.icon === 'book' && <><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></>}
                      {item.icon === 'code' && <><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></>}
                    </svg>
                  </div>
                  <div>
                    <div className="contact-item-label">{item.label}</div>
                    <div className="contact-item-val">{item.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="contact-form">
            {sent ? (
              <div style={{textAlign:'center',padding:'40px 0'}}>
                <div style={{fontSize:'48px',marginBottom:'16px'}}>✓</div>
                <div style={{fontSize:'20px',fontWeight:'700',color:'var(--success)',marginBottom:'8px'}}>
                  Message sent
                </div>
                <div style={{fontSize:'14px',color:'var(--text-3)'}}>
                  We will respond within 2 business days.
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 style={{fontSize:'18px',fontWeight:'700',marginBottom:'24px',color:'var(--text)'}}>
                  Send a message
                </h3>
                <div className="form-row">
                  <div className="form-group">
                    <label>First name</label>
                    <input type="text" placeholder="Dr. John" required />
                  </div>
                  <div className="form-group">
                    <label>Last name</label>
                    <input type="text" placeholder="Smith" required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Email address</label>
                  <input type="email" placeholder="john.smith@hospital.org" required />
                </div>
                <div className="form-group">
                  <label>Enquiry type</label>
                  <select required>
                    <option value="">Select…</option>
                    <option>Clinical deployment</option>
                    <option>Research collaboration</option>
                    <option>Technical integration</option>
                    <option>General enquiry</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea placeholder="Tell us about your institution and intended use…" required />
                </div>
                <button type="submit" className="btn btn-primary" style={{width:'100%',justifyContent:'center'}}>
                  Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
