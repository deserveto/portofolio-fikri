import { experience, sectionMeta } from '../data/config'

function Experience() {
  return (
    <section id={sectionMeta.experience.id} className="section reveal" data-reveal>
      <header className="section-heading">
        <p>{sectionMeta.experience.number}</p>
        <h2>{sectionMeta.experience.title}</h2>
      </header>

      <div className="timeline">
        {experience.map((entry) => (
          <article className="timeline-entry" key={`${entry.title}-${entry.year}`}>
            <p className="timeline-year">{entry.year}</p>
            <h3>{entry.title.toUpperCase()}</h3>
            <p className="timeline-org">{entry.org.toUpperCase()}</p>
            <p>{entry.description}</p>
            <ul className="tag-list">
              {entry.tags.map((tag) => (
                <li key={`${entry.title}-${tag}`}>[{tag.toUpperCase()}]</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Experience
