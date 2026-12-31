import { Link } from 'react-router-dom'
import { shopCards } from '../../data/products'
import Placeholder from '../Placeholder'

function ShopCard({ title, variant, className }) {
  return (
    <div className={`relative flex flex-col overflow-hidden ${className}`}>
      <Placeholder variant={variant} showIcon={false} className="absolute inset-0 w-full h-full" />
      <div className="relative flex flex-col justify-center gap-5 mt-auto w-full md:w-[65%] px-9 py-10 bg-card-overlay">
        <h3 className="text-h3 text-white">{title}</h3>
        <Link
          to="/shop"
          className="flex flex-col items-center w-[198px] px-10 py-[15px] border border-white rounded-[5px] text-btn text-white"
        >
          Explore Items
        </Link>
      </div>
    </div>
  )
}

function ShopCards() {
  const [large, ...small] = shopCards

  return (
    <section className="flex flex-col w-full bg-white">
      <div className="flex flex-col md:flex-row items-stretch gap-[15px] w-full max-w-[1185px] mx-auto px-6 py-6 md:py-20">
        <ShopCard
          title={large.title}
          variant={large.variant}
          className="h-[556px] md:h-[572px] md:flex-[612]"
        />

        <div className="flex flex-col gap-[15px] md:flex-[558]">
          {small.map((card) => (
            <ShopCard
              key={card.id}
              title={card.title}
              variant={card.variant}
              className="h-[398px] md:h-[278px]"
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ShopCards
