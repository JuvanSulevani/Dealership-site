import Hero from '../components/Hero'
import QuickSearch from '../components/QuickSearch'
import Welcome from '../components/Welcome'
import BrandSearch from '../components/BrandSearch'
import Finance from '../components/Finance'
import Reviews from '../components/Reviews'
import FeaturedCars from '../components/FeaturedCars'

export default function Home() {
  return (
    <>
      <Hero />
      <QuickSearch />
      <Welcome />
      <BrandSearch />
      <Finance />
      <Reviews />
      <FeaturedCars />
    </>
  )
}
