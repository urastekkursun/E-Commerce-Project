import Placeholder from '../Placeholder'
import { shopCategories } from '../../data/products'

function ShopCategories() {
  return (
    <section className="flex flex-col w-full bg-light-gray">
      <div className="flex flex-col md:flex-row md:justify-center gap-[15px] w-full max-w-[333px] md:max-w-[1088px] mx-auto py-6 md:pt-0 md:pb-12">
        {shopCategories.map((category) => (
          <div
            key={category.id}
            className="relative flex flex-col items-center justify-center w-full md:w-[205px] h-[300px] md:h-[223px] overflow-hidden"
          >
            <Placeholder
              variant={category.variant}
              showIcon={false}
              className="absolute inset-0 w-full h-full"
            />
            <div className="absolute inset-0 bg-black/25" />
            <div className="relative flex flex-col items-center text-white text-center">
              <h2 className="text-h5">{category.title}</h2>
              <p className="text-h6 md:text-paragraph">{category.count} Items</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ShopCategories
