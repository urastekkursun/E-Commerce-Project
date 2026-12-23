import ProductCard from '../ProductCard'
import { bestsellerProducts } from '../../data/products'

// Detay sayfasındaki Bestseller bölümü. Açık olan ürün listede tekrar gösterilmiyor.
function RelatedProducts({ currentProductId }) {
  const products = bestsellerProducts
    .filter((product) => product.id !== currentProductId)
    .slice(0, 8)

  return (
    <section className="flex flex-col w-full bg-light-gray">
      <div className="flex flex-col gap-6 w-full max-w-[396px] md:max-w-[1098px] mx-auto px-6 py-12">
        <h2 className="pb-6 border-b-2 border-[#ECECEC] text-h3 text-text-dark text-center md:text-left">
          BESTSELLER PRODUCTS
        </h2>

        <div className="flex flex-col md:flex-row md:flex-wrap md:justify-center gap-[30px] md:gap-y-6">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              align="left"
              // tasarımda mobilde 4, masaüstünde 8 ürün var
              className={`md:w-[239px] ${index >= 4 ? 'hidden md:flex' : ''}`}
              imageClassName="h-[427px] md:h-[280px]"
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default RelatedProducts
