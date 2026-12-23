import Breadcrumb from '../Breadcrumb'

function ShopHeader() {
  return (
    <section className="flex flex-col w-full bg-light-gray">
      <div className="flex flex-col md:flex-row md:justify-between items-center gap-[30px] w-full max-w-[1049px] mx-auto px-6 md:px-0 py-6">
        <h1 className="py-6 md:py-0 text-h3 text-text-dark">Shop</h1>
        <Breadcrumb />
      </div>
    </section>
  )
}

export default ShopHeader
