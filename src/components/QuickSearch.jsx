import { Link } from 'react-router-dom'
import './QuickSearch.css'

const bodyTypes = [
  {
    name: 'Sedan',
    svg: (
      <svg viewBox="0 0 200 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M30 55 Q35 30 70 25 Q95 22 120 25 Q155 28 170 55" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        <line x1="20" y1="55" x2="180" y2="55" stroke="currentColor" strokeWidth="2.5"/>
        <circle cx="55" cy="58" r="10" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        <circle cx="145" cy="58" r="10" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        <line x1="70" y1="25" x2="70" y2="55" stroke="currentColor" strokeWidth="1.5" opacity="0.4"/>
        <line x1="120" y1="25" x2="120" y2="55" stroke="currentColor" strokeWidth="1.5" opacity="0.4"/>
      </svg>
    )
  },
  {
    name: 'Coupe',
    svg: (
      <svg viewBox="0 0 200 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M25 55 Q35 28 80 22 Q110 20 135 28 Q165 35 175 55" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        <line x1="20" y1="55" x2="180" y2="55" stroke="currentColor" strokeWidth="2.5"/>
        <circle cx="55" cy="58" r="10" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        <circle cx="148" cy="58" r="10" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        <line x1="80" y1="22" x2="80" y2="55" stroke="currentColor" strokeWidth="1.5" opacity="0.4"/>
      </svg>
    )
  },
  {
    name: 'Convertible',
    svg: (
      <svg viewBox="0 0 200 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M25 52 Q40 32 70 28 L130 28 Q160 32 175 52" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        <line x1="20" y1="52" x2="180" y2="52" stroke="currentColor" strokeWidth="2.5"/>
        <circle cx="55" cy="55" r="10" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        <circle cx="148" cy="55" r="10" stroke="currentColor" strokeWidth="2.5" fill="none"/>
      </svg>
    )
  },
  {
    name: 'SUV',
    svg: (
      <svg viewBox="0 0 200 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M25 55 Q30 20 65 15 Q100 12 135 15 Q170 18 175 55" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        <line x1="20" y1="55" x2="180" y2="55" stroke="currentColor" strokeWidth="2.5"/>
        <circle cx="55" cy="58" r="12" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        <circle cx="145" cy="58" r="12" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        <line x1="65" y1="15" x2="65" y2="55" stroke="currentColor" strokeWidth="1.5" opacity="0.4"/>
        <line x1="135" y1="15" x2="135" y2="55" stroke="currentColor" strokeWidth="1.5" opacity="0.4"/>
      </svg>
    )
  },
  {
    name: 'Minivan/Van',
    svg: (
      <svg viewBox="0 0 200 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 55 Q22 15 60 12 L150 12 Q175 12 178 55" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        <line x1="18" y1="55" x2="182" y2="55" stroke="currentColor" strokeWidth="2.5"/>
        <circle cx="55" cy="58" r="11" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        <circle cx="150" cy="58" r="11" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        <line x1="100" y1="12" x2="100" y2="55" stroke="currentColor" strokeWidth="1.5" opacity="0.4"/>
      </svg>
    )
  },
  {
    name: 'Truck',
    svg: (
      <svg viewBox="0 0 200 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M25 55 Q30 20 65 15 Q85 13 100 15 L100 35 L170 35 Q178 38 178 55" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        <line x1="20" y1="55" x2="182" y2="55" stroke="currentColor" strokeWidth="2.5"/>
        <circle cx="55" cy="58" r="11" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        <circle cx="155" cy="58" r="11" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        <line x1="100" y1="15" x2="100" y2="55" stroke="currentColor" strokeWidth="1.5" opacity="0.4"/>
      </svg>
    )
  }
]

export default function QuickSearch() {
  return (
    <section className="quick-search">
      <div className="container">
        <h2 className="quick-search__title">QUICK SEARCH</h2>
        <div className="quick-search__grid">
          {bodyTypes.map((type) => (
            <Link
              key={type.name}
              to={`/inventory?body=${type.name}`}
              className="quick-search__card"
            >
              <div className="quick-search__icon">{type.svg}</div>
              <span className="quick-search__label">{type.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
