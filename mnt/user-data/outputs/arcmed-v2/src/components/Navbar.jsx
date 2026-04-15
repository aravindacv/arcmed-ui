import { useState } from 'react'

export default function Navbar({ activePage, setActivePage }) {
  const [open, setOpen] = useState(false)
  const links = [
    { id:'home',     label:'Home' },
    { id:'about',    label:'About' },
    { id:'how',      label:'How it works' },
    { id:'team',     label:'Our team' },
    { id:'contact',  label:'Contact' },
  ]

  function nav(id) {
    if (id === 'diagnose') { setActivePage('diagnose'); setOpen(false); return }
    setActivePage('home')
    setOpen(false)
    setTimeout(() => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior:'smooth', block:'start' })
    }, 50)
  }

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <div className="navbar-logo" onClick={() => nav('home')}>
          <span className="navbar-logo-mark">ARCMED</span>
          <span className="navbar-logo-sub">Clinical AI</span>
        </div>

        <div className="navbar-links">
          {links.map(l => (
            <button key={l.id} className="nav-link" onClick={() => nav(l.id)}>
              {l.label}
            </button>
          ))}
        </div>

        <div style={{display:'flex',alignItems:'center',gap:'12px'}}>
          <button className="btn btn-primary navbar-cta" onClick={() => setActivePage('diagnose')}>
            Start diagnosis
          </button>
          <button className="burger" onClick={() => setOpen(!open)}>
            <span style={{transform: open ? 'rotate(45deg) translate(5px,5px)' : 'none'}} />
            <span style={{opacity: open ? 0 : 1}} />
            <span style={{transform: open ? 'rotate(-45deg) translate(5px,-5px)' : 'none'}} />
          </button>
        </div>
      </div>

      {open && (
        <div style={{
          position:'absolute',top:'68px',left:0,right:0,
          background:'#fff',borderBottom:'1px solid var(--border)',
          padding:'12px 24px',zIndex:200
        }}>
          {links.map(l => (
            <button key={l.id} className="nav-link"
              style={{display:'block',width:'100%',textAlign:'left',padding:'12px 16px'}}
              onClick={() => nav(l.id)}>
              {l.label}
            </button>
          ))}
          <button className="btn btn-primary" style={{width:'100%',marginTop:'8px',justifyContent:'center'}}
            onClick={() => nav('diagnose')}>
            Start diagnosis
          </button>
        </div>
      )}
    </nav>
  )
}
