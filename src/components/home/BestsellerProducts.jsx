import ProductCard from '../ProductCard'
import SectionHeading from '../SectionHeading'
import { bestsellerProducts } from '../../data/products'

function BestsellerProducts() {
  return (
    <section className="flex flex-col w-full bg-white">
      <div className="flex flex-col items-center gap-6 w-full max-w-[1124px] mx-auto px-6 py-20">
        <SectionHeading
          tagline="Featured Products"
          title="BESTSELLER PRODUCTS"
          description="Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics"
          hideTaglineOnMobile
        />

        <div className="flex flex-col md:flex-row md:flex-wrap md:justify-center items-center gap-[30px] py-2">
          {bestsellerProducts.map((product) => (
            <ProductCard
              key={product.id}
              variant={product.variant}
              title={product.title}
              category={product.category}
              oldPrice={product.oldPrice}
              newPrice={product.newPrice}
            />
          ))}
        </div>

        <button
          type="button"
          className="flex flex-col items-center w-[256px] px-10 py-[15px] border border-primary rounded-[5px] text-btn text-primary whitespace-nowrap"
        >
          LOAD MORE PRODUCTS
        </button>
      </div>
    </section>
  )
}

export default BestsellerProducts
