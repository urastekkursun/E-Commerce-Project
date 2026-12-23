import { Eye, Heart, ShoppingCart, Star } from 'lucide-react'

// Düğmeler şimdilik sadece görünüm.
const actions = [
  { label: 'Add to favorites', Icon: Heart },
  { label: 'Add to cart', Icon: ShoppingCart },
  { label: 'Quick view', Icon: Eye },
]

function ProductInfo({ product }) {
  const { title, rating, reviewCount, newPrice, availability, description, colors } = product

  return (
    <div className="flex flex-col items-start w-full md:flex-1 md:min-w-0 px-3 min-[400px]:px-6 pt-[11px] pb-6">
      <h1 className="text-h4 text-text-dark">{title}</h1>

      <div className="flex flex-row items-center gap-2.5 mt-3">
        <div
          role="img"
          aria-label={`${rating} out of 5 stars`}
          className="flex flex-row gap-[5px] text-[#F3CD03]"
        >
          {[1, 2, 3, 4, 5].map((star) => (
            <Star key={star} size={22} className={star <= rating ? 'fill-current' : ''} />
          ))}
        </div>
        <span className="text-h6 text-text-second">{reviewCount} Reviews</span>
      </div>

      <p className="mt-5 text-h3 text-text-dark">{newPrice}</p>
      <p className="flex flex-row gap-[5px] mt-[5px] text-h6 text-text-second">
        Availability : <span className="text-primary">{availability}</span>
      </p>

      <p className="mt-8 max-w-[464px] text-paragraph text-[#858585]">{description}</p>

      <div className="flex w-full max-w-[445px] mt-4 md:mt-[27px] border-t border-muted" />

      <div className="flex flex-row items-center gap-2.5 mt-[18px] md:mt-7">
        {colors.map((color) => (
          <span key={color} className={`w-[30px] h-[30px] rounded-full ${color}`} />
        ))}
      </div>

      <div className="flex flex-row flex-wrap items-center gap-2.5 mt-12 md:mt-[67px]">
        <button
          type="button"
          className="flex flex-col items-center px-5 py-2.5 bg-primary rounded-[5px] text-h6 text-white whitespace-nowrap"
        >
          Select Options
        </button>
        {actions.map(({ label, Icon }) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            className="flex flex-shrink-0 items-center justify-center w-10 h-10 bg-white border border-[#E8E8E8] rounded-full text-text-dark"
          >
            <Icon size={20} />
          </button>
        ))}
      </div>
    </div>
  )
}

export default ProductInfo
