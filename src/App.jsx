import AnnouncementBar from './components/AnnouncementBar'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Categories from './components/Categories'
import FeaturedProducts from './components/FeaturedProducts'
import Shop from './components/Shop'
import SeasonalCollection from './components/SeasonalCollection'
import BrandStory from './components/BrandStory'
import Inspiration from './components/Inspiration'
import Reviews from './components/Reviews'
import Journal from './components/Journal'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'

function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#f7f3ec] text-stone-950">
      <AnnouncementBar />
      <Navbar />

      <main>
        <Hero />
        <Categories />
        <FeaturedProducts />
        <Shop />
        <SeasonalCollection />
        <BrandStory />
        <Inspiration />
        <Reviews />
        <Journal />
        <Newsletter />
      </main>

      <Footer />
      <CartDrawer />
    </div>
  )
}

export default App