// Hem ana sayfada hem Shop'ta kullanıyoruz. Ölçüler Shop'ta className ile değişiyor,
// colors verilirse fiyatın altına renk noktaları geliyor.
import Placeholder from './Placeholder'

function ProductCard({
  variant,
  title,
  category,
  oldPrice,
  newPrice,
  colors,
  className = 'md:w-[183px]',
  imageClassName = 'h-[360px] md:h-[238px]',
}) {
  return (
    <article className={`flex flex-col items-start w-full bg-white ${className}`}>
      <div className={`flex w-full ${imageClassName}`}>
        <Placeholder variant={variant} label={title} className="w-full h-full" />
      </div>

      <div className="flex flex-col items-center gap-2.5 w-full px-[25px] pt-[25px] pb-[35px]">
        <h3 className="text-h5 text-text-dark text-center">{title}</h3>
        <p className="text-link text-text-second text-center">{category}</p>
        <div className="flex flex-row items-start gap-1.5 px-[3px] py-[5px]">
          <span className="text-h5 text-muted text-center">{oldPrice}</span>
          <span className="text-h5 text-success text-center">{newPrice}</span>
        </div>
        {colors && (
          <div className="flex flex-row items-center gap-1.5">
            {colors.map((color, index) => (
              <span key={index} className={`w-4 h-4 rounded-full ${color}`} />
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

export default ProductCard
