// Hem ana sayfada hem Shop'ta kullanıyoruz. Ölçüler Shop'ta className ile değişiyor,
// colors verilirse fiyatın altına renk noktaları geliyor.
// Kartın tamamı ürünün detay sayfasına gidiyor.
import { Link } from 'react-router-dom'
import { getProductUrl } from '../utils/productUrl'
import Placeholder from './Placeholder'

function ProductCard({
  product,
  colors,
  align = 'center',
  className = 'md:w-[183px]',
  imageClassName = 'h-[360px] md:h-[238px]',
}) {
  const { variant, title, category, oldPrice, newPrice } = product
  const alignClassName = align === 'left' ? 'items-start text-left' : 'items-center text-center'

  return (
    <Link
      to={getProductUrl(product)}
      className={`flex flex-col items-start w-full bg-white ${className}`}
    >
      <div className={`flex w-full ${imageClassName}`}>
        <Placeholder variant={variant} label={title} className="w-full h-full" />
      </div>

      <div className={`flex flex-col gap-2.5 w-full px-[25px] pt-[25px] pb-[35px] ${alignClassName}`}>
        <h3 className="text-h5 text-text-dark">{title}</h3>
        <p className="text-link text-text-second">{category}</p>
        <div className="flex flex-row items-start gap-1.5 px-[3px] py-[5px]">
          <span className="text-h5 text-muted">{oldPrice}</span>
          <span className="text-h5 text-success">{newPrice}</span>
        </div>
        {colors && (
          <div className="flex flex-row items-center gap-1.5">
            {colors.map((color, index) => (
              <span key={index} className={`w-4 h-4 rounded-full ${color}`} />
            ))}
          </div>
        )}
      </div>
    </Link>
  )
}

export default ProductCard
