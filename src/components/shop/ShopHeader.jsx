import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

function ShopHeader() {
  return (
    <section className="flex flex-col w-full bg-light-gray">
      <div className="flex flex-col md:flex-row md:justify-between items-center gap-[30px] w-full max-w-[1049px] mx-auto px-6 md:px-0 py-6">
        <h1 className="py-6 md:py-0 text-h3 text-text-dark">Shop</h1>
        <nav aria-label="Breadcrumb" className="flex flex-row items-center gap-[15px] py-2.5">
          <Link to="/" className="text-h6 text-text-dark">
            Home
          </Link>
          <ChevronRight size={16} className="text-muted" />
          <span className="text-h6 text-text-second md:text-muted">Shop</span>
        </nav>
      </div>
    </section>
  )
}

export default ShopHeader
