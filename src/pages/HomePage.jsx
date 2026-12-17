import Hero from '../components/home/Hero'
import Clients from '../components/home/Clients'
import ShopCards from '../components/home/ShopCards'
import BestsellerProducts from '../components/home/BestsellerProducts'
import FeaturedContent from '../components/home/FeaturedContent'
import Features from '../components/home/Features'
import FeaturedPosts from '../components/home/FeaturedPosts'

function HomePage() {
  return (
    <div className="flex flex-col">
      <Hero />
      <Clients />
      <ShopCards />
      <BestsellerProducts />
      <FeaturedContent />
      <Features />
      <FeaturedPosts />
    </div>
  )
}

export default HomePage
