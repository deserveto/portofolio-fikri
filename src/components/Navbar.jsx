import { useState } from 'react'
import { headerInfo, navigation, themeConfig } from '../data/config'

function Navbar({ themePalette, onThemePaletteChange }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleMenuToggle = () => {
    setIsMenuOpen((currentState) => !currentState)
  }

  const handleNavItemClick = () => {
    setIsMenuOpen(false)
  }

  return (
    <nav className="navbar" aria-label={headerInfo.displayName}>
      <div className="navbar-top">
        <a className="brand" href="#hero" onClick={handleNavItemClick}>
          {headerInfo.displayName.toUpperCase()}
        </a>

        <button
          type="button"
          className="nav-toggle invert-on-hover"
          onClick={handleMenuToggle}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav-panel"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {isMenuOpen ? '[CLOSE]' : '[MENU]'}
        </button>
      </div>

      <div id="mobile-nav-panel" className={`navbar-right ${isMenuOpen ? 'is-open' : ''}`}>
        <ul className="nav-links">
          {navigation.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} onClick={handleNavItemClick}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="theme-controls" aria-label={themeConfig.labels.controlsAriaLabel}>
          <label className="palette-label" htmlFor="theme-palette-select">
            {themeConfig.labels.palette}
          </label>

          <select
            id="theme-palette-select"
            className="palette-select"
            value={themePalette}
            onChange={(event) => onThemePaletteChange(event.target.value)}
          >
            {Object.entries(themeConfig.palettes).map(([key, palette]) => (
              <option key={key} value={key}>
                {palette.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
