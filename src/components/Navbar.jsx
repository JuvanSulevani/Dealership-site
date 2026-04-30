import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FiMapPin, FiMenu, FiX, FiChevronDown } from 'react-icons/fi'
import { FaInstagram, FaLinkedinIn, FaFacebookF } from 'react-icons/fa'
import './Navbar.css'

const navLinks = [
  { label: 'Home', path: '/' },
  {
    label: 'Inventory', path: '/inventory',
    children: [
      { label: 'All Inventory', path: '/inventory' },
      { label: 'Toronto Inventory', path: '/inventory?location=toronto' },
      { label: 'London Inventory', path: '/inventory?location=london' },
    ]
  },
  {
    label: 'Financing', path: '/finance',
    children: [
      { label: 'Finance Department', path: '/finance' },
      { label: 'Finance Application', path: '/finance#apply' },
    ]
  },
  { label: 'Trade-in Appraisal', path: '/trade-in' },
  {
    label: 'Dealership', path: '/about',
    children: [
      { label: 'About Us', path: '/about' },
      { label: 'Contact Us', path: '/contact' },
    ]
  },
  { label: 'Directions', path: '/directions' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setActiveDropdown(null)
  }, [location])

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        <Link to="/" className="navbar__logo">
          <span className="logo-icon">DDA</span>
          <span className="logo-divider"></span>
          <span className="logo-text">DREAM DRIVE<br/>AUTO</span>
        </Link>

        <div className="navbar__right">
          <div className="navbar__locations">
            <a href="/directions" className="navbar__location">
              <FiMapPin size={14} /> Toronto
            </a>
            <span className="navbar__loc-divider">|</span>
            <a href="/directions" className="navbar__location">
              <FiMapPin size={14} /> London
            </a>
            <span className="navbar__loc-divider">|</span>
            <div className="navbar__socials">
              <a href="#" aria-label="Instagram"><FaInstagram size={16} /></a>
              <a href="#" aria-label="LinkedIn"><FaLinkedinIn size={16} /></a>
              <a href="#" aria-label="Facebook"><FaFacebookF size={14} /></a>
            </div>
          </div>

          <ul className={`navbar__links ${mobileOpen ? 'navbar__links--open' : ''}`}>
            {navLinks.map((link) => (
              <li
                key={link.label}
                className={`navbar__item ${link.children ? 'has-dropdown' : ''}`}
                onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  to={link.path}
                  className={`navbar__link ${location.pathname === link.path ? 'navbar__link--active' : ''}`}
                >
                  {link.label}
                  {link.children && <FiChevronDown size={14} className="dropdown-arrow" />}
                </Link>
                {link.children && activeDropdown === link.label && (
                  <ul className="navbar__dropdown">
                    {link.children.map((child) => (
                      <li key={child.label}>
                        <Link to={child.path}>{child.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          <button
            className="navbar__burger"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  )
}
