import ShopHeader from '../components/shop/ShopHeader'
import ShopCategories from '../components/shop/ShopCategories'
import ShopFilterRow from '../components/shop/ShopFilterRow'
import Pagination from '../components/shop/Pagination'
import ProductCard from '../components/ProductCard'
import Clients from '../components/home/Clients'
import { shopProducts } from '../data/products'

// Figma'da son nokta mobilde koyu, masaüstünde yeşil.
const productColors = ['bg-primary', 'bg-success', 'bg-alert', 'bg-text-dark md:bg-success']

function ShopPage() {
  return (
    <div className="flex flex-col">
      <ShopHeader />
      <ShopCategories />

      <section className="flex flex-col w-full bg-white">
        <ShopFilterRow total={shopProducts.length} />

        <div className="flex flex-col items-center gap-12 w-full max-w-[328px] md:max-w-[1048px] mx-auto py-20 md:py-12">
          <div className="flex flex-col md:flex-row md:flex-wrap md:justify-center gap-[30px] md:gap-y-12 w-full">
            {shopProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                variant={product.variant}
                title={product.title}
                category={product.category}
                oldPrice={product.oldPrice}
                newPrice={product.newPrice}
                colors={productColors}
                // mobilde ilk 4 ürün yeterli, tasarım da öyle
                className={`md:w-[239px] ${index >= 4 ? 'hidden md:flex' : ''}`}
                imageClassName="h-[427px] md:h-[300px]"
              />
            ))}
          </div>

          <Pagination />
        </div>
      </section>

      <Clients className="bg-light-gray" />
    </div>
  )
}

export default ShopPage
