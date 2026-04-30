import { FiHeart, FiMessageCircle, FiSend } from 'react-icons/fi'
import './FeaturedCars.css'

const cars = [
  {
    handle: 'dreamdriveauto',
    location: 'Toronto, ON',
    description: '2022 Mercedes-Maybach GLS 600. Fully loaded! Designo interior. Only 12,000km!',
    likes: 69,
    color: '#1a1a2e',
  },
  {
    handle: 'dreamdriveauto',
    location: 'Toronto, ON',
    description: '2019 Lamborghini Urus. Branding package, Diamond stitched leather, 23" wheels.',
    likes: 74,
    color: '#0f2027',
  },
  {
    handle: 'dreamdriveauto',
    location: 'Toronto, ON',
    description: '2012 Rolls Royce Ghost. Black on black. Only 39,000km! Navigation, night vision.',
    likes: 72,
    color: '#1a1128',
  },
  {
    handle: 'dreamdriveauto',
    location: 'Toronto, ON',
    description: '2022 Mercedes G63 AMG. Factory paint! Red leather interior. Head turner!',
    likes: 43,
    color: '#1f1a0f',
  },
]

export default function FeaturedCars() {
  return (
    <section className="featured">
      <div className="container">
        <h2 className="featured__title">Dream Drive Auto on INSTAGRAM</h2>
        <p className="featured__subtitle">
          We are committed to making you a long-lasting customer and friend
        </p>
        <div className="featured__grid">
          {cars.map((car, i) => (
            <div key={i} className="featured__card">
              <div className="featured__card-header">
                <div className="featured__avatar">
                  <span>DDA</span>
                </div>
                <div className="featured__card-info">
                  <span className="featured__handle">{car.handle}</span>
                  <span className="featured__location">{car.location}</span>
                </div>
                <span className="featured__dots">⋮</span>
              </div>

              <div className="featured__image" style={{ background: car.color }}>
                <div className="featured__image-placeholder">
                  <div className="featured__logo-watermark">
                    <span className="logo-mark">DDA</span>
                    <span className="logo-mark-text">DREAM DRIVE<br/>AUTO</span>
                  </div>
                </div>
              </div>

              <div className="featured__card-footer">
                <div className="featured__actions">
                  <FiHeart size={20} />
                  <FiMessageCircle size={20} />
                  <FiSend size={20} />
                </div>
                <span className="featured__likes">{car.likes} likes</span>
                <p className="featured__desc">
                  <strong>{car.handle}</strong> {car.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
