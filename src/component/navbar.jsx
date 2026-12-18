import { useState } from 'react'
import alpineLogo from '../assets/alpine-explore-logo.svg'
import './navbar.css'

const navigationItems = [
  'Activities',
  'Destination',
  'Gallery',
  'Guest Book',
  'Events & News',
  'Company',
  'Contact Us',
  'Why Choose Us',
  'Message from the Managing Director',
]

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  function closeMenu() {
    setIsMenuOpen(false)
  }

  function openMenu() {
    setIsMenuOpen(true)
  }

  return (
    <header className="site-header">
      <a className="site-brand" href="#home">
        <img className="site-brand__logo" src={alpineLogo} alt="" />
        <span className="site-brand__copy">
          <span className="site-brand__name">Alpine Explore Nepal (Pvt). Ltd</span>
          <span className="site-brand__tagline">Himalayas Adventure Travel &amp; Trek Company</span>
        </span>
      </a>
      <div
        className="site-menu"
        onMouseEnter={openMenu}
        onMouseLeave={closeMenu}
        onFocus={openMenu}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            closeMenu()
          }
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            closeMenu()
          }
        }}
      >
        <button
          className="site-menu-toggle"
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="site-nav-dropdown"
          onClick={openMenu}
        >
          <span className="site-menu-toggle__icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>Menu</span>
        </button>
        {isMenuOpen && (
          <div className="nav-dropdown" id="site-nav-dropdown" aria-labelledby="nav-dropdown-title">
            <div className="nav-dropdown__header">
              <h2 id="nav-dropdown-title">Explore</h2>
              <button
                className="nav-dropdown__close"
                type="button"
                aria-label="Close menu"
                onClick={closeMenu}
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <nav className="primary-nav" aria-label="Main navigation">
              <ul className="primary-nav__list">
                <li className="primary-nav__item">
                  <a className="primary-nav__link" href="#home" onClick={closeMenu}>
                    Home
                  </a>
                </li>
                {navigationItems.map((label) => (
                  <li className="primary-nav__item" key={label}>
                    <a className="primary-nav__link" href="#home" onClick={closeMenu}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Navbar