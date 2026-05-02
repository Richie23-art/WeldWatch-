const certs = [
  {
    id: 1,
    title: 'B.Eng Metallurgical & Materials Engineering',
    issuer: 'Federal University of Technology / University',
    year: '2022',
    skills: ['Materials Science', 'Metallurgy', 'Structural Analysis', 'Welding Engineering'],
    badgeColor: '#1B263B',
    credlySlug: null,
  },
  {
    id: 2,
    title: 'NSQ Level 3 — Welding & Fabrication',
    issuer: 'TVET / Skills Training Centre, Federal Polytechnic Nekede',
    year: '2024',
    skills: ['GTAW/TIG Welding', 'GMAW/MIG Welding', 'Weld QC & Inspection', 'Fabrication Layout'],
    badgeColor: '#FF6B35',
    credlySlug: 'nsq-welding-l3',
  },
  {
    id: 3,
    title: 'NSQ Level 3 — React Development',
    issuer: 'TVET / Skills Training Centre',
    year: '2024',
    skills: ['React 18', 'React Router', 'Vite', 'Component Architecture'],
    badgeColor: '#0EA5E9',
    credlySlug: 'nsq-react-l3',
  },
  {
    id: 4,
    title: 'IT Specialist — HTML & CSS',
    issuer: 'Certiport / Pearson VUE',
    year: '2023',
    skills: ['HTML5 Semantics', 'CSS3 Layouts', 'Responsive Design', 'WCAG Accessibility'],
    badgeColor: '#2ECC71',
    credlySlug: 'it-specialist-html-css',
  },
]

export default function About() {
  return (
    <section className="about" aria-labelledby="about-title">
      <header className="about-header">
        <div className="about-avatar" aria-hidden="true">
          <span className="avatar-initials">RO</span>
        </div>
        <div className="about-intro">
          <h1 id="about-title">Okere Richard Nnaemeka</h1>
          <p className="about-handle">
            <a href="https://github.com/Richie23art" target="_blank" rel="noopener noreferrer"
               aria-label="GitHub profile: Richie23art">
              github.com/Richie23art
            </a>
          </p>
          <p className="about-bio">
            B.Eng Metallurgical &amp; Materials Engineering &bull; NSQ Level 3 Welding &bull;
            NSQ Level 3 React &bull; IT Specialist HTML/CSS &bull;
            M.Eng Candidate, ACE-SPED, University of Nigeria Nsukka.
            Currently researching fire-retardant biolignin-composite coatings
            for welded aluminum solar tracker structures.
          </p>
        </div>
      </header>

      <section aria-labelledby="certs-title">
        <h2 id="certs-title" className="section-title">
          <span className="title-prefix">// </span>Certifications &amp; Credentials
        </h2>
        <ul className="certs-grid" role="list">
          {certs.map(cert => (
            <li key={cert.id} className="cert-card">
              <div className="cert-badge-area">
                <div
                  className="cert-badge-placeholder"
                  style={{ '--badge-color': cert.badgeColor }}
                  aria-label={`Credential badge for ${cert.title}`}
                >
                  <span className="badge-num">0{cert.id}</span>
                  {cert.credlySlug ? (
                    <a
                      href={`https://www.credly.com/badges/${cert.credlySlug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="credly-link"
                      aria-label={`View ${cert.title} on Credly`}
                    >
                      Verify on Credly ↗
                    </a>
                  ) : (
                    <span className="credly-link credly-na">Transcript</span>
                  )}
                </div>
              </div>
              <div className="cert-info">
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
                <p className="cert-year">Issued {cert.year}</p>
                <ul className="cert-skills" aria-label="Skills covered">
                  {cert.skills.map((s, i) => (
                    <li key={i} className="skill-tag">{s}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="about-thesis" aria-labelledby="thesis-title">
        <h2 id="thesis-title" className="section-title">
          <span className="title-prefix">// </span>Thesis Project
        </h2>
        <blockquote className="thesis-quote">
          "Development and Digital Performance Monitoring of Fire-Retardant
          Biolignin-Composite Coated Welded Aluminum Solar Tracker Frames"
        </blockquote>
        <p>ACE-SPED M.Eng &bull; University of Nigeria Nsukka &bull; 2025 – 2027</p>
      </section>
    </section>
  )
}
