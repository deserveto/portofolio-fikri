import { labels, personalInfo, sectionMeta } from '../data/config'

function About() {
  const stats = [
    { label: labels.stats.gpa, value: personalInfo.gpa },
    { label: labels.stats.university, value: personalInfo.university },
    { label: labels.stats.location, value: personalInfo.location },
    { label: labels.stats.status, value: personalInfo.status },
  ]

  return (
    <section id={sectionMeta.about.id} className="section reveal" data-reveal>
      <header className="section-heading">
        <p>{sectionMeta.about.number}</p>
        <h2>{sectionMeta.about.title}</h2>
      </header>
      <div className="about-grid">
        <p className="about-bio">{personalInfo.bio}</p>
        <div className="about-stats">
          {stats.map((item) => (
            <article className="stat-block" key={item.label}>
              <p className="stat-label">{item.label}</p>
              <p className="stat-value">{item.value}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
