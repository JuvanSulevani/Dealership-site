import { useState } from 'react'
import { FiSearch, FiFilter } from 'react-icons/fi'
import './Inventory.css'

const sampleCars = [
  { id: 1, year: 2022, make: 'Mercedes-Benz', model: 'GLS 600 Maybach', price: 189900, km: 12000, body: 'SUV', location: 'toronto', color: '#1a1a2e' },
  { id: 2, year: 2021, make: 'BMW', model: 'M4 Competition', price: 79900, km: 28000, body: 'Coupe', location: 'toronto', color: '#0f2027' },
  { id: 3, year: 2019, make: 'Lamborghini', model: 'Urus', price: 249900, km: 35000, body: 'SUV', location: 'london', color: '#1a1128' },
  { id: 4, year: 2020, make: 'Audi', model: 'RS7 Sportback', price: 109900, km: 42000, body: 'Sedan', location: 'toronto', color: '#1f1a0f' },
  { id: 5, year: 2018, make: 'Porsche', model: '911 Carrera S', price: 129900, km: 31000, body: 'Coupe', location: 'london', color: '#0a1628' },
  { id: 6, year: 2021, make: 'Mercedes-Benz', model: 'G63 AMG', price: 219900, km: 15000, body: 'SUV', location: 'toronto', color: '#1a1a0f' },
  { id: 7, year: 2020, make: 'Tesla', model: 'Model S Plaid', price: 89900, km: 22000, body: 'Sedan', location: 'london', color: '#0f1a1a' },
  { id: 8, year: 2017, make: 'Rolls Royce', model: 'Ghost', price: 199900, km: 39000, body: 'Sedan', location: 'toronto', color: '#1a0f1a' },
  { id: 9, year: 2022, make: 'Ford', model: 'Mustang GT', price: 49900, km: 8000, body: 'Coupe', location: 'london', color: '#1a1a0a' },
  { id: 10, year: 2023, make: 'Toyota', model: 'Supra GR', price: 62900, km: 5000, body: 'Coupe', location: 'toronto', color: '#0a1a1a' },
  { id: 11, year: 2019, make: 'Chevrolet', model: 'Corvette C8', price: 79900, km: 25000, body: 'Coupe', location: 'toronto', color: '#1a0f0a' },
  { id: 12, year: 2021, make: 'Range Rover', model: 'Sport SVR', price: 119900, km: 18000, body: 'SUV', location: 'london', color: '#0f0a1a' },
]

export default function Inventory() {
  const [search, setSearch] = useState('')
  const [make, setMake] = useState('')
  const [body, setBody] = useState('')

  const filtered = sampleCars.filter(c => {
    if (search && !`${c.year} ${c.make} ${c.model}`.toLowerCase().includes(search.toLowerCase())) return false
    if (make && c.make !== make) return false
    if (body && c.body !== body) return false
    return true
  })

  const allMakes = [...new Set(sampleCars.map(c => c.make))].sort()
  const allBodies = [...new Set(sampleCars.map(c => c.body))].sort()

  return (
    <div className="inventory-page">
      <div className="inventory-page__hero">
        <h1>Our Inventory</h1>
        <p>Browse our wide selection of quality pre-owned vehicles</p>
      </div>

      <div className="inventory-page__content container">
        <div className="inventory-page__filters">
          <div className="inventory-page__search-bar">
            <FiSearch size={18} />
            <input
              type="text"
              placeholder="Search vehicles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="inventory-page__filter-row">
            <select value={make} onChange={(e) => setMake(e.target.value)}>
              <option value="">All Makes</option>
              {allMakes.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
            <select value={body} onChange={(e) => setBody(e.target.value)}>
              <option value="">All Body Types</option>
              {allBodies.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>

          <span className="inventory-page__count">{filtered.length} vehicles found</span>
        </div>

        <div className="inventory-page__grid">
          {filtered.map((car) => (
            <div key={car.id} className="inventory-card glass-card">
              <div className="inventory-card__image" style={{ background: car.color }}>
                <div className="inventory-card__badge">{car.location === 'toronto' ? 'Toronto' : 'London'}</div>
                <div className="inventory-card__logo-placeholder">
                  <span className="logo-mark" style={{fontSize:'0.9rem', opacity: 0.3, color:'white'}}>DDA</span>
                </div>
              </div>
              <div className="inventory-card__info">
                <h3 className="inventory-card__title">{car.year} {car.make} {car.model}</h3>
                <div className="inventory-card__meta">
                  <span>{car.km.toLocaleString()} km</span>
                  <span>{car.body}</span>
                </div>
                <div className="inventory-card__price">${car.price.toLocaleString()}</div>
                <button className="btn-primary inventory-card__btn">View Details</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
