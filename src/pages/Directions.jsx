import { FiMapPin, FiPhone, FiClock, FiNavigation } from 'react-icons/fi'
import './Directions.css'

const locations = [
  {
    name: 'Toronto Location',
    address: '123 Auto Drive, Toronto, Ontario, M3J 2P7',
    phone: '+1 416-555-1234',
    hours: 'Mon – Sat: 10:00 AM – 6:00 PM | Sun: Closed',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2884.5!2d-79.47!3d43.76!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDPCsDQ1JzM2LjAiTiA3OcKwMjgnMTIuMCJX!5e0!3m2!1sen!2sca!4v1234567890',
  },
  {
    name: 'London Location',
    address: '456 Motor Ave, London, Ontario, N5Y 3M3',
    phone: '+1 519-555-5678',
    hours: 'Mon – Sat: 10:00 AM – 6:00 PM | Sun: Closed',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2918.5!2d-81.23!3d42.98!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDLCsDU4JzQ4LjAiTiA4McKwMTMnNDguMCJX!5e0!3m2!1sen!2sca!4v1234567890',
  }
]

export default function Directions() {
  return (
    <div className="directions-page">
      <div className="directions-page__hero">
        <h1>Directions</h1>
        <p>Visit us at either of our two convenient locations</p>
      </div>

      <div className="directions-page__content container">
        {locations.map((loc) => (
          <div key={loc.name} className="directions-page__location glass-card">
            <div className="directions-page__map">
              <iframe
                src={loc.mapUrl}
                width="100%"
                height="300"
                style={{ border: 0, borderRadius: '8px' }}
                allowFullScreen=""
                loading="lazy"
                title={loc.name}
              />
            </div>
            <div className="directions-page__info">
              <h2>{loc.name}</h2>
              <div className="directions-page__detail">
                <FiMapPin size={18} />
                <span>{loc.address}</span>
              </div>
              <div className="directions-page__detail">
                <FiPhone size={18} />
                <a href={`tel:${loc.phone.replace(/\s|-/g, '')}`}>{loc.phone}</a>
              </div>
              <div className="directions-page__detail">
                <FiClock size={18} />
                <span>{loc.hours}</span>
              </div>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(loc.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary directions-page__btn"
              >
                <FiNavigation size={16} /> Get Directions
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
