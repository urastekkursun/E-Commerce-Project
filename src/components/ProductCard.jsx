// Bestseller bölümünde tekrar eden ürün kartı.
import Placeholder from './Placeholder'

function ProductCard({ variant, title, category, oldPrice, newPrice }) {
  return (
    <article className="flex flex-col items-start w-full md:w-[183px] bg-white">
      <div className="flex w-full h-[360px] md:h-[238px]">
        <Placeholder variant={variant} label={title} className="w-full h-full" />
      </div>

      <div className="flex flex-col items-center gap-2.5 w-full px-[25px] pt-[25px] pb-[35px]">
        <h3 className="text-h5 text-text-dark text-center">{title}</h3>
        <p className="text-link text-text-second text-center">{category}</p>
        <div className="flex flex-row items-start gap-1.5 px-[3px] py-[5px]">
          <span className="text-h5 text-muted text-center">{oldPrice}</span>
          <span className="text-h5 text-success text-center">{newPrice}</span>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
