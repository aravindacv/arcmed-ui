const team = [
  {
    initials: 'AC',
    name: 'Dr. Aravinda C V',
    title: 'Principal Investigator',
    affil: 'MECIT, Muscat, Oman',
    bio: 'Postdoctoral researcher specialising in AI, deep learning, and quantum machine learning. Lead architect of the ARCMED framework.',
  },
  {
    initials: 'JR',
    name: 'Dr. J. E. Raja',
    title: 'Co-Investigator',
    affil: 'Collaborating Institution',
    bio: 'Expert in multimodal machine learning and medical image analysis. Co-author on IEEE Access and Scientific Reports publications.',
  },
  {
    initials: 'SA',
    name: 'Dr. S. Alasmari',
    title: 'Clinical Advisor',
    affil: 'Collaborating Institution',
    bio: 'Clinical dermatology specialist providing domain expertise for model validation and clinical deployment protocols.',
  },
]

export default function Team() {
  return (
    <section className="team section" id="team">
      <div className="container">
        <div style={{textAlign:'center'}}>
          <div className="section-label">Our team</div>
          <h2 className="section-title">Research & clinical team</h2>
          <p className="section-sub" style={{margin:'0 auto'}}>
            Interdisciplinary team combining AI research, medical imaging expertise,
            and clinical dermatology practice.
          </p>
        </div>
        <div className="team-grid">
          {team.map(m => (
            <div key={m.name} className="team-card">
              <div className="team-avatar">{m.initials}</div>
              <div className="team-name">{m.name}</div>
              <div className="team-title">{m.title}</div>
              <div className="team-affil">{m.affil}</div>
              <div className="team-bio">{m.bio}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
