import { useState } from 'react'
import { FiDollarSign } from 'react-icons/fi'
import './FinancePage.css'

export default function FinancePage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', income: '', vehicle: '', message: '' })
  const [calc, setCalc] = useState({ price: 40000, down: 5000, rate: 6.99, term: 60 })

  const monthlyPayment = () => {
    const principal = calc.price - calc.down
    const monthlyRate = calc.rate / 100 / 12
    if (monthlyRate === 0) return (principal / calc.term).toFixed(2)
    const payment = principal * (monthlyRate * Math.pow(1 + monthlyRate, calc.term)) / (Math.pow(1 + monthlyRate, calc.term) - 1)
    return payment.toFixed(2)
  }

  return (
    <div className="finance-page">
      <div className="finance-page__hero">
        <h1>Finance Department</h1>
        <p>Get behind the wheel of your dream car with our flexible financing options</p>
      </div>

      <div className="finance-page__content container">
        <div className="finance-page__grid">
          <section className="finance-page__section glass-card" id="calculator">
            <h2><FiDollarSign /> Finance Calculator</h2>
            <p className="finance-page__desc">Estimate your monthly payments</p>

            <div className="finance-page__calc">
              <div className="finance-page__field">
                <label>Vehicle Price ($)</label>
                <input type="number" value={calc.price} onChange={(e) => setCalc({...calc, price: +e.target.value})} />
              </div>
              <div className="finance-page__field">
                <label>Down Payment ($)</label>
                <input type="number" value={calc.down} onChange={(e) => setCalc({...calc, down: +e.target.value})} />
              </div>
              <div className="finance-page__field">
                <label>Interest Rate (%)</label>
                <input type="number" step="0.01" value={calc.rate} onChange={(e) => setCalc({...calc, rate: +e.target.value})} />
              </div>
              <div className="finance-page__field">
                <label>Term (months)</label>
                <select value={calc.term} onChange={(e) => setCalc({...calc, term: +e.target.value})}>
                  <option value={24}>24 months</option>
                  <option value={36}>36 months</option>
                  <option value={48}>48 months</option>
                  <option value={60}>60 months</option>
                  <option value={72}>72 months</option>
                  <option value={84}>84 months</option>
                </select>
              </div>
            </div>

            <div className="finance-page__result">
              <span className="finance-page__result-label">Estimated Monthly Payment</span>
              <span className="finance-page__result-value">${monthlyPayment()}</span>
              <span className="finance-page__result-note">*This is an estimate only. Actual rates may vary.</span>
            </div>
          </section>

          <section className="finance-page__section glass-card" id="apply">
            <h2>Apply for Financing</h2>
            <p className="finance-page__desc">Fill out the form below and we'll get back to you within 24 hours</p>

            <form className="finance-page__form" onSubmit={(e) => { e.preventDefault(); alert('Application submitted! We will contact you shortly.') }}>
              <div className="finance-page__field">
                <label>Full Name</label>
                <input type="text" required placeholder="John Doe" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} />
              </div>
              <div className="finance-page__field">
                <label>Email Address</label>
                <input type="email" required placeholder="john@example.com" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} />
              </div>
              <div className="finance-page__field">
                <label>Phone Number</label>
                <input type="tel" required placeholder="+1 (416) 555-1234" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} />
              </div>
              <div className="finance-page__field">
                <label>Annual Income</label>
                <input type="text" placeholder="$50,000" value={form.income} onChange={(e) => setForm({...form, income: e.target.value})} />
              </div>
              <div className="finance-page__field">
                <label>Vehicle of Interest</label>
                <input type="text" placeholder="2022 Mercedes-Benz GLS 600" value={form.vehicle} onChange={(e) => setForm({...form, vehicle: e.target.value})} />
              </div>
              <div className="finance-page__field finance-page__field--full">
                <label>Additional Notes</label>
                <textarea rows={4} placeholder="Any additional information..." value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} />
              </div>
              <button type="submit" className="btn-primary">Submit Application</button>
            </form>
          </section>
        </div>
      </div>
    </div>
  )
}
