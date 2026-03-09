import { FileDown } from 'lucide-react'
import { heroPriorities, personalInfo } from '../data/config'
import { labels } from '../data/config'

function Hero() {
  const stackedName = personalInfo.name.toUpperCase().split(' ')
  const lastIndex = stackedName.length - 1

  return (
    <section id="hero" className="hero section">
      <div className="hero-top">
        <div className="hero-name-wrap">
          <h1 className="hero-name" aria-label={personalInfo.name.toUpperCase()}>
            {stackedName.map((part, index) => (
              <span
                key={`${part}-${index}`}
                className={`hero-name-line ${index === lastIndex ? 'hero-name-line-last' : ''}`}
              >
                {part}
                {index === lastIndex ? (
                  <span className="cursor" aria-hidden="true">
                    █
                  </span>
                ) : null}
              </span>
            ))}
          </h1>
        </div>

        <figure className="hero-photo-frame" aria-label={personalInfo.name}>
          <img
            src={personalInfo.photo}
            alt={personalInfo.name}
            className="hero-photo"
            onError={(event) => {
              event.currentTarget.style.visibility = 'hidden'
            }}
          />
        </figure>
      </div>

      <p className="hero-tagline">{personalInfo.tagline.toUpperCase()}</p>

      <p className="status-badge">[{` ${personalInfo.status.toUpperCase()} `}]</p>

      <div className="hero-actions">
        <a
          className="action-button hero-cv-button invert-on-hover"
          href={personalInfo.resumeUrl}
          target="_blank"
          rel="noreferrer"
        >
          <FileDown size={17} strokeWidth={2.5} />
          {labels.resumeButton}
        </a>
      </div>

      <ul className="priority-list">
        {heroPriorities.map((priority) => (
          <li key={priority} className="priority-item">
            {priority}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Hero
