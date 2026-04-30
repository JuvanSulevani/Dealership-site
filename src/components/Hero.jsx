import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiSearch } from 'react-icons/fi'
import './Hero.css'

const makes = ['Acura','Audi','BMW','Chevrolet','Dodge','Ford','GMC','Honda','Hyundai','Infiniti','Jeep','Kia','Lexus','Mazda','Mercedes-Benz','Mitsubishi','Nissan','Subaru','Toyota','Volkswagen']
const years = Array.from({length: 20}, (_, i) => 2026 - i)

export default function Hero() {
  const navigate = useNavigate()
  const [filters, setFilters] = useState({ location: '', make: '', model: '', year: '' })

  const handleSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    Object.entries(filters).forEach(([k, v]) => { if (v) params.set(k, v) })
    navigate(`/inventory?${params.toString()}`)
  }

  return (
    <section className="hero" id="hero">
      <div className="hero__overlay"></div>
      <div className="hero__content container">
        <h1 className="hero__title animate-fade-in-up">
          Welcome To <span className="hero__highlight">Dream Drive Auto</span>
        </h1>

        <form className="hero__search" onSubmit={handleSearch}>
          <div className="hero__search-bar">
            <FiSearch className="hero__search-icon" />
            <input
              type="text"
              placeholder="Search inventory..."
              className="hero__input"
              onChange={(e) => setFilters({...filters, model: e.target.value})}
            />
          </div>

          <div className="hero__filters">
            <select
              className="hero__select"
              value={filters.location}
              onChange={(e) => setFilters({...filters, location: e.target.value})}
            >
              <option value="">All Locations</option>
              <option value="toronto">Toronto</option>
              <option value="london">London</option>
            </select>

            <select
              className="hero__select"
              value={filters.make}
              onChange={(e) => setFilters({...filters, make: e.target.value})}
            >
              <option value="">Make</option>
              {makes.map(m => <option key={m} value={m}>{m}</option>)}
            </select>

            <select
              className="hero__select"
              value={filters.model}
              onChange={(e) => setFilters({...filters, model: e.target.value})}
            >
              <option value="">Model</option>
            </select>

            <select
              className="hero__select"
              value={filters.year}
              onChange={(e) => setFilters({...filters, year: e.target.value})}
            >
              <option value="">Year</option>
              {years.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>

          <button type="submit" className="hero__search-btn">Search</button>
        </form>
      </div>

      <div className="hero__scroll-indicator">
        <div className="hero__scroll-line"></div>
      </div>
    </section>
  )
}
