import { ExternalLink, Github } from 'lucide-react'
import { labels, projects, sectionMeta } from '../data/config'

function Projects() {
  return (
    <section id={sectionMeta.projects.id} className="section reveal" data-reveal>
      <header className="section-heading">
        <p>{sectionMeta.projects.number}</p>
        <h2>{sectionMeta.projects.title}</h2>
      </header>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card invert-on-hover" key={project.id}>
            {project.featured ? <p className="stamp">{labels.featured}</p> : null}

            <h3>{project.title.toUpperCase()}</h3>
            <p className="project-description">{project.description}</p>

            <ul className="tag-list">
              {project.tags.map((tag) => (
                <li key={`${project.id}-${tag}`}>[{tag.toUpperCase()}]</li>
              ))}
            </ul>

            <div className="project-actions">
              {project.demo ? (
                <a
                  className="action-button project-demo-button"
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalLink size={16} strokeWidth={2.5} />
                  {labels.demoButton}
                </a>
              ) : null}

              <a
                className="action-button project-action-button"
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={16} strokeWidth={2.5} />
                {labels.githubButton}
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
