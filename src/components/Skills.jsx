import { sectionMeta, skills } from '../data/config'

function Skills() {
  return (
    <section id={sectionMeta.skills.id} className="section reveal" data-reveal>
      <header className="section-heading">
        <p>{sectionMeta.skills.number}</p>
        <h2>{sectionMeta.skills.title}</h2>
      </header>

      <div className="skills-grid">
        {skills.map((skillGroup) => (
          <article className="skill-block" key={skillGroup.category}>
            <h3>{skillGroup.category.toUpperCase()}</h3>
            <ul>
              {skillGroup.items.map((item) => (
                <li key={`${skillGroup.category}-${item}`}>{`> ${item.toUpperCase()}`}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills
