import './AboutUs.css'

export default function AboutUs() {
  return (
    <div className="about-page">
      <div className="about-page__hero">
        <h1>About Us</h1>
        <p>Your trusted partner in finding the perfect vehicle</p>
      </div>

      <div className="about-page__content container">
        <div className="about-page__grid">
          <div className="about-page__card glass-card">
            <h2>Our Story</h2>
            <p>
              Dream Drive Auto was founded with a simple mission: to make buying a quality pre-owned vehicle
              an enjoyable, transparent, and stress-free experience. Since our founding, we've grown into
              one of Ontario's most trusted used car dealerships, serving customers across Toronto and London.
            </p>
            <p>
              We believe that everyone deserves to drive a vehicle they love, which is why we carefully select
              each car in our inventory and put it through a comprehensive inspection before it hits our lot.
            </p>
          </div>

          <div className="about-page__card glass-card">
            <h2>Our Values</h2>
            <div className="about-page__values">
              <div className="about-page__value">
                <span className="about-page__value-icon">🤝</span>
                <h3>Transparency</h3>
                <p>No hidden fees, no pressure tactics. We believe in honest, upfront pricing.</p>
              </div>
              <div className="about-page__value">
                <span className="about-page__value-icon">✅</span>
                <h3>Quality</h3>
                <p>Every vehicle undergoes a rigorous multi-point inspection before sale.</p>
              </div>
              <div className="about-page__value">
                <span className="about-page__value-icon">💎</span>
                <h3>Service</h3>
                <p>Our team goes above and beyond to ensure your complete satisfaction.</p>
              </div>
              <div className="about-page__value">
                <span className="about-page__value-icon">🏆</span>
                <h3>Selection</h3>
                <p>From luxury to economy, we offer a diverse range of quality vehicles.</p>
              </div>
            </div>
          </div>

          <div className="about-page__card about-page__card--wide glass-card">
            <h2>Why Choose Dream Drive Auto?</h2>
            <div className="about-page__stats">
              <div className="about-page__stat">
                <span className="about-page__stat-number">500+</span>
                <span className="about-page__stat-label">Vehicles Sold</span>
              </div>
              <div className="about-page__stat">
                <span className="about-page__stat-number">4.9★</span>
                <span className="about-page__stat-label">Google Rating</span>
              </div>
              <div className="about-page__stat">
                <span className="about-page__stat-number">2</span>
                <span className="about-page__stat-label">Locations</span>
              </div>
              <div className="about-page__stat">
                <span className="about-page__stat-number">100%</span>
                <span className="about-page__stat-label">Satisfaction</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
