import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Inventory from './pages/Inventory'
import FinancePage from './pages/FinancePage'
import ContactUs from './pages/ContactUs'
import AboutUs from './pages/AboutUs'
import TradeIn from './pages/TradeIn'
import Directions from './pages/Directions'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/finance" element={<FinancePage />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/trade-in" element={<TradeIn />} />
          <Route path="/directions" element={<Directions />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
