import { useState } from 'react'
import Navbar     from './components/Navbar'
import Hero       from './components/Hero'
import Stats      from './components/Stats'
import About      from './components/About'
import HowItWorks from './components/HowItWorks'
import Team       from './components/Team'
import DiagnosisTool from './components/DiagnosisTool'
import Contact    from './components/Contact'
import Footer     from './components/Footer'

export default function App() {
  const [activePage, setActivePage] = useState('home')

  return (
    <div className="site">
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      {activePage === 'home' && (
        <>
          <Hero onStartDiagnosis={() => setActivePage('diagnose')} />
          <Stats />
          <About />
          <HowItWorks />
          <Team />
          <Contact />
        </>
      )}
      {activePage === 'diagnose' && (
        <DiagnosisTool onBack={() => setActivePage('home')} />
      )}
      <Footer />
    </div>
  )
}
