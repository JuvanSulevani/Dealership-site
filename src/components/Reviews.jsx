import { FaStar } from 'react-icons/fa'
import { FcGoogle } from 'react-icons/fc'
import './Reviews.css'

const reviews = [
  {
    name: 'SARAH MITCHELL',
    text: "Dream Drive Auto is hands down an outstanding used car dealership! The environment is so welcoming and friendly. My sales rep was amazing right from the very first interaction and throughout the whole process...",
  },
  {
    name: 'JAMES KOWALSKI',
    text: "I was searching for a specific car within my budget and contacted several dealerships. Dream Drive were the most responsive with prompt replies and follow up phone calls. Made sure I could view and test drive my BMW...",
  },
  {
    name: 'MICHAEL CHEN',
    text: "Great Service, Great Communication! The staff are fantastic. I bought a Mercedes GLK, the vehicle was in immaculate condition. Runs great, drives amazing. Would highly recommend to anyone...",
  },
]

export default function Reviews() {
  return (
    <section className="reviews">
      <div className="container">
        <h2 className="section-title">REVIEWS & TESTIMONIALS</h2>
        <div className="reviews__grid">
          {reviews.map((review) => (
            <div key={review.name} className="reviews__card glass-card">
              <h3 className="reviews__name">{review.name}</h3>
              <div className="reviews__stars">
                <FcGoogle size={22} />
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="reviews__star" />
                ))}
              </div>
              <p className="reviews__text">{review.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
