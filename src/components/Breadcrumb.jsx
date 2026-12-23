// "Home > Shop" yolu. Shop sayfasında düz yazı, detay sayfasında (linkToShop) Shop'a dönen link.
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

const shopClassName = 'text-h6 text-text-second md:text-muted'

function Breadcrumb({ linkToShop = false }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-row items-center gap-[15px] py-2.5">
      <Link to="/" className="text-h6 text-text-dark">
        Home
      </Link>
      <ChevronRight size={16} className="text-muted" />
      {linkToShop ? (
        <Link to="/shop" className={shopClassName}>
          Shop
        </Link>
      ) : (
        <span className={shopClassName}>Shop</span>
      )}
    </nav>
  )
}

export default Breadcrumb
