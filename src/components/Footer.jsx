import { FileDown, Github, Instagram, Linkedin, Mail } from 'lucide-react'
import { footerInfo, labels, personalInfo, socialLinks } from '../data/config'

const iconByKey = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  email: Mail,
}

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer id="footer" className="section footer reveal" data-reveal>
      <div className="social-links">
        {socialLinks.map((item) => {
          const Icon = iconByKey[item.key]
          return (
            <a key={item.key} href={item.href} className="social-link invert-on-hover" target="_blank" rel="noreferrer">
              <Icon size={18} strokeWidth={2.5} />
              <span>{item.label}</span>
            </a>
          )
        })}
      </div>

      <a
        className="action-button footer-cv-button invert-on-hover"
        href={personalInfo.resumeUrl}
        target="_blank"
        rel="noreferrer"
      >
        <FileDown size={17} strokeWidth={2.5} />
        {labels.resumeButton}
      </a>

      <p className="copyright-line">
        © {year} — {footerInfo.displayName.toUpperCase()} — {labels.copyrightMid}
      </p>
    </footer>
  )
}

export default Footer
