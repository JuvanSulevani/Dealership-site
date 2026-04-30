import { Link } from 'react-router-dom'
import './BrandSearch.css'

const brands = [
  { name: 'Hyundai', letter: 'H' },
  { name: 'Mazda', letter: 'M' },
  { name: 'Mitsubishi', letter: '◆' },
  { name: 'Chevrolet', letter: '+' },
  { name: 'Volkswagen', letter: 'VW' },
  { name: 'Nissan', letter: 'N' },
  { name: 'Toyota', letter: 'T' },
  { name: 'GMC', letter: 'G' },
  { name: 'BMW', letter: 'B' },
  { name: 'Mercedes', letter: '★' },
]

export default function BrandSearch() {
  return (
    <section className="brand-search">
      <div className="container">
        <h2 className="brand-search__title">QUICK SEARCH BY MAKE</h2>
        <div className="brand-search__grid">
          {brands.map((brand) => (
            <Link
              key={brand.name}
              to={`/inventory?make=${brand.name}`}
              className="brand-search__item"
              title={brand.name}
            >
              <div className="brand-search__logo">
                <span className="brand-search__letter">{brand.letter}</span>
              </div>
              <span className="brand-search__name">{brand.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
