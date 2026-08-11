import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Phone,
  Mail,
  Search,
  ShoppingCart,
  Heart,
  User,
  Menu,
  X,
  ChevronDown,
} from 'lucide-react'
import BrandLogo from '../components/BrandLogo'
import { navLinks } from '../data/navigation'
import { headerSocials } from '../data/social'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="flex flex-col">
      {/* Koyu üst şerit — mobil tasarımda yok */}
      <div className="hidden md:flex bg-text-dark text-white">
        <div className="flex flex-row justify-between items-center w-full max-w-[1440px] mx-auto px-6 h-[58px]">
          <div className="flex flex-row items-center gap-2.5">
            <a href="tel:+225550179" className="flex flex-row items-center gap-1.5 p-2.5">
              <Phone size={16} />
              <span className="text-h6">(225) 555-0118</span>
            </a>
            <a
              href="mailto:michelle.rivera@example.com"
              className="flex flex-row items-center gap-1.5 p-2.5"
            >
              <Mail size={16} />
              <span className="text-h6">michelle.rivera@example.com</span>
            </a>
          </div>

          <p className="text-h6">Follow Us and get a chance to win 80% off</p>

          <div className="flex flex-row items-center gap-2.5">
            <span className="text-h6">Follow Us :</span>
            <div className="flex flex-row items-center gap-2.5">
              {headerSocials.map((social) => (
                <a key={social.name} href={social.href} aria-label={social.name} className="p-1">
                  <BrandLogo
                    viewBox={social.viewBox}
                    path={social.path}
                    className="h-4 w-4"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Ana navbar */}
      <div className="flex flex-col bg-white">
        <div className="flex flex-row justify-between items-center w-full max-w-[1200px] mx-auto px-6 h-[58px] md:h-[70px]">
          <Link to="/" className="text-h3 text-text-dark">
            Bandage
          </Link>

          {/* Desktop menü */}
          <nav className="hidden md:flex flex-row items-center gap-[15px]">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="flex flex-row items-center gap-1 text-link text-text-second hover:text-text-dark"
              >
                {item.label}
                {item.hasDropdown && <ChevronDown size={12} />}
              </Link>
            ))}
          </nav>

          {/* Desktop aksiyonlar */}
          <div className="hidden md:flex flex-row items-center text-primary">
            <Link to="/login" className="flex flex-row items-center gap-1.5 px-3 py-2">
              <User size={12} />
              <span className="text-link">Login / Register</span>
            </Link>
            <button type="button" aria-label="Search" className="p-3">
              <Search size={16} />
            </button>
            <button type="button" aria-label="Cart" className="flex flex-row items-center gap-1 p-3">
              <ShoppingCart size={16} />
              <span className="text-small">1</span>
            </button>
            <button
              type="button"
              aria-label="Favorites"
              className="flex flex-row items-center gap-1 p-3"
            >
              <Heart size={16} />
              <span className="text-small">1</span>
            </button>
          </div>

          {/* Mobil aksiyonlar */}
          <div className="flex md:hidden flex-row items-center gap-5 text-text-dark">
            <button type="button" aria-label="Search">
              <Search size={24} />
            </button>
            <button type="button" aria-label="Cart">
              <ShoppingCart size={24} />
            </button>
            <button
              type="button"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobil menü */}
        {isMenuOpen && (
          <nav className="flex md:hidden flex-col items-center gap-[30px] py-12">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setIsMenuOpen(false)}
                className="text-mobile-menu text-text-second"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}

export default Header
