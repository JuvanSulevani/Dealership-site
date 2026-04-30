import { useState } from 'react'
import './TradeIn.css'

export default function TradeIn() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', year: '', make: '', model: '', km: '', condition: 'excellent', notes: '' })

  return (
    <div className="tradein-page">
      <div className="tradein-page__hero">
        <h1>Trade-In Appraisal</h1>
        <p>Get a competitive offer for your current vehicle</p>
      </div>

      <div className="tradein-page__content container">
        <form className="tradein-page__form glass-card" onSubmit={(e) => { e.preventDefault(); alert('Trade-in request submitted! We will contact you with an appraisal.') }}>
          <h2>Your Vehicle Information</h2>
          <p className="tradein-page__desc">Fill out the details below and we'll provide you with a fair market estimate.</p>

          <div className="tradein-page__grid">
            <div className="tradein-page__field">
              <label>Full Name</label>
              <input type="text" required placeholder="John Doe" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} />
            </div>
            <div className="tradein-page__field">
              <label>Email</label>
              <input type="email" required placeholder="john@example.com" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} />
            </div>
            <div className="tradein-page__field">
              <label>Phone</label>
              <input type="tel" required placeholder="+1 (416) 555-1234" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} />
            </div>
            <div className="tradein-page__field">
              <label>Vehicle Year</label>
              <input type="text" required placeholder="2020" value={form.year} onChange={(e) => setForm({...form, year: e.target.value})} />
            </div>
            <div className="tradein-page__field">
              <label>Make</label>
              <input type="text" required placeholder="Toyota" value={form.make} onChange={(e) => setForm({...form, make: e.target.value})} />
            </div>
            <div className="tradein-page__field">
              <label>Model</label>
              <input type="text" required placeholder="Camry" value={form.model} onChange={(e) => setForm({...form, model: e.target.value})} />
            </div>
            <div className="tradein-page__field">
              <label>Kilometres</label>
              <input type="text" placeholder="65,000" value={form.km} onChange={(e) => setForm({...form, km: e.target.value})} />
            </div>
            <div className="tradein-page__field">
              <label>Condition</label>
              <select value={form.condition} onChange={(e) => setForm({...form, condition: e.target.value})}>
                <option value="excellent">Excellent</option>
                <option value="good">Good</option>
                <option value="fair">Fair</option>
                <option value="poor">Poor</option>
              </select>
            </div>
          </div>

          <div className="tradein-page__field tradein-page__field--full">
            <label>Additional Notes</label>
            <textarea rows={4} placeholder="Any modifications, damage, or special details..." value={form.notes} onChange={(e) => setForm({...form, notes: e.target.value})} />
          </div>

          <button type="submit" className="btn-primary">Submit for Appraisal</button>
        </form>
      </div>
    </div>
  )
}
