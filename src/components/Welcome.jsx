import './Welcome.css'

export default function Welcome() {
  return (
    <section className="welcome">
      <div className="welcome__overlay"></div>
      <div className="welcome__content container">
        <span className="welcome__eyebrow">W e l c o m e&nbsp;&nbsp;t o</span>
        <h2 className="welcome__title">D r e a m&nbsp;&nbsp;D r i v e&nbsp;&nbsp;A u t o</h2>
        <p className="welcome__text">
          One of Toronto's largest pre-owned dealerships! Competitive prices & fast approvals! Check us out today!
        </p>
        <p className="welcome__text">
          Contact us today to schedule a test drive, and experience the difference a dependable used car dealership can make at Dream Drive Auto. We look forward to helping you find the best vehicle to suit your needs and preferences.
        </p>
        <p className="welcome__cta">
          For inquiries and appointments, call us at{' '}
          <a href="tel:+14165551234" className="welcome__phone">+1 416-555-1234</a>
        </p>
      </div>
    </section>
  )
}
