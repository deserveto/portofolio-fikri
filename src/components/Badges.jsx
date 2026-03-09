import { badges, labels, sectionMeta } from '../data/config'

function Badges() {
  return (
    <section id={sectionMeta.badges.id} className="section reveal" data-reveal>
      <header className="section-heading">
        <p>{sectionMeta.badges.number}</p>
        <h2>{sectionMeta.badges.title}</h2>
      </header>

      <div className="badges-grid">
        {badges.map((badge) => (
          <a
            key={badge.title}
            href={badge.url}
            className="badge-card invert-on-hover"
            target="_blank"
            rel="noreferrer"
          >
            <p className="verified-chip">{labels.verified}</p>
            <h3>{badge.title.toUpperCase()}</h3>
            <p>{badge.issuer.toUpperCase()}</p>
          </a>
        ))}
      </div>
    </section>
  )
}

export default Badges
