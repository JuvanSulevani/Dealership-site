import { Link } from 'react-router-dom'
import { FiDollarSign, FiRefreshCw, FiTruck } from 'react-icons/fi'
import './Finance.css'

const ctaCards = [
  {
    icon: <FiDollarSign size={28} />,
    title: 'APPLY FOR FINANCING',
    desc: 'Be prepared and shop with confidence.',
    link: '/finance#apply'
  },
  {
    icon: <FiRefreshCw size={28} />,
    title: 'FINANCE CALCULATOR',
    desc: 'Estimate Your Financing Options',
    link: '/finance#calculator'
  },
  {
    icon: <FiTruck size={28} />,
    title: 'VIEW OUR INVENTORY',
    desc: 'Find Your Dream Car at a Competitive price',
    link: '/inventory'
  },
]

export default function Finance() {
  return (
    <section className="finance">
      <div className="finance__overlay"></div>
      <div className="finance__content container">
        <div className="finance__left">
          <h2 className="finance__title">Welcome To Our Finance Department</h2>
          <p className="finance__subtitle">Finance Department — Dream Drive Auto</p>
          <p className="finance__text">
            At Dream Drive Auto, we understand that financing a vehicle can be a complex process.
            That's why our finance department is dedicated to making it as straightforward and stress-free as possible.
          </p>
          <p className="finance__text">
            We offer competitive prices and fast approvals to ensure you get behind the wheel of your dream car
            without unnecessary delays. Our team works tirelessly to secure the best rates tailored to your unique situation.
          </p>
          <p className="finance__phone">
            For inquiries and appointments, call us at{' '}
            <a href="tel:+14165551234">+1 416-555-1234</a>.
          </p>
          <Link to="/finance" className="btn-outline finance__btn">GET APPROVED</Link>
        </div>

        <div className="finance__right">
          {ctaCards.map((card) => (
            <Link key={card.title} to={card.link} className="finance__card">
              <div className="finance__card-icon">{card.icon}</div>
              <div className="finance__card-text">
                <h4>{card.title}</h4>
                <p>{card.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
