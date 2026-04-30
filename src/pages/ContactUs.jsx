import { useState } from 'react'
import { FiPhone, FiMapPin, FiMail, FiClock } from 'react-icons/fi'
import './ContactUs.css'

export default function ContactUs() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })

  return (
    <div className="contact-page">
      <div className="contact-page__hero">
        <h1>Contact Us</h1>
        <p>We'd love to hear from you. Reach out anytime!</p>
      </div>

      <div className="contact-page__content container">
        <div className="contact-page__grid">
          <form className="contact-page__form glass-card" onSubmit={(e) => { e.preventDefault(); alert('Message sent! We will get back to you shortly.') }}>
            <h2>Send Us a Message</h2>
            <div className="contact-page__field">
              <label>Full Name</label>
              <input type="text" required placeholder="Your name" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} />
            </div>
            <div className="contact-page__field">
              <label>Email</label>
              <input type="email" required placeholder="your@email.com" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} />
            </div>
            <div className="contact-page__field">
              <label>Phone</label>
              <input type="tel" placeholder="+1 (416) 555-1234" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} />
            </div>
            <div className="contact-page__field">
              <label>Message</label>
              <textarea rows={5} required placeholder="How can we help you?" value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} />
            </div>
            <button type="submit" className="btn-primary">Send Message</button>
          </form>

          <div className="contact-page__info">
            <div className="contact-page__info-card glass-card">
              <FiPhone size={22} className="contact-page__icon" />
              <h3>Phone</h3>
              <a href="tel:+14165551234">+1 416-555-1234</a>
            </div>
            <div className="contact-page__info-card glass-card">
              <FiMail size={22} className="contact-page__icon" />
              <h3>Email</h3>
              <a href="mailto:info@dreamdriveauto.ca">info@dreamdriveauto.ca</a>
            </div>
            <div className="contact-page__info-card glass-card">
              <FiMapPin size={22} className="contact-page__icon" />
              <h3>Toronto Location</h3>
              <p>123 Auto Drive, Toronto, ON</p>
            </div>
            <div className="contact-page__info-card glass-card">
              <FiClock size={22} className="contact-page__icon" />
              <h3>Hours</h3>
              <p>Mon—Sat: 10AM — 6PM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
