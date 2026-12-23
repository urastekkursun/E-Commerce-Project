import { ChevronRight } from 'lucide-react'
import Placeholder from '../Placeholder'

const heading = 'the quick fox jumps over'
const paragraph =
  'Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official consequent door ENIM RELIT Mollie. Excitation venial consequent sent nostrum met.'
const listItem = 'the quick fox jumps over the lazy dog'

const tab = 'flex flex-row items-center gap-2 py-6 md:px-6 text-text-second'

function FeatureList({ count }) {
  return (
    <div className="flex flex-col gap-[30px]">
      <h2 className="text-h3 text-text-dark">{heading}</h2>
      <ul className="flex flex-col gap-2.5">
        {Array.from({ length: count }, (_, i) => (
          <li key={i} className="flex flex-row items-start gap-[13px] text-h6 text-text-second">
            <ChevronRight size={16} className="flex-shrink-0 mt-1" />
            {listItem}
          </li>
        ))}
      </ul>
    </div>
  )
}

// Sekmeler şimdilik sadece görünüm, tasarımda yalnızca Description'ın içeriği var.
function ProductDescription({ variant, reviewCount }) {
  return (
    <section className="flex flex-col w-full bg-white">
      <div className="flex flex-col w-full max-w-[396px] md:max-w-[1098px] mx-auto px-3 md:px-6">
        <div className="flex flex-row flex-wrap justify-between md:justify-center gap-x-2 md:gap-0 py-2 md:border-b border-[#ECECEC] text-[12px] min-[400px]:text-[14px] leading-6 tracking-[0.2px] font-bold whitespace-nowrap">
          <span className={`${tab} font-semibold underline md:no-underline`}>Description</span>
          <span className={tab}>Additional Information</span>
          <span className={tab}>
            Reviews <span className="text-success">({reviewCount})</span>
          </span>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-start gap-[30px] w-full max-w-[380px] md:max-w-[1098px] mx-auto px-6 pt-6 pb-20 md:pt-12 md:pb-12">
        <div className="flex w-full md:flex-1 pr-[9px] pb-2.5 bg-[#C4C4C4]/20 rounded-[5px]">
          <Placeholder variant={variant} className="w-full h-[271px] md:h-[372px] rounded-[5px]" />
        </div>

        <div className="flex flex-col gap-[30px] w-full md:flex-1 py-[25px] md:pt-0">
          <h2 className="text-h3 text-text-dark">{heading}</h2>
          <div className="flex flex-col gap-5 text-paragraph text-text-second">
            <p>{paragraph}</p>
            <p>{paragraph}</p>
            <p>{paragraph}</p>
          </div>
        </div>

        <div className="flex flex-col gap-[25px] w-full md:flex-1">
          <FeatureList count={4} />
          <FeatureList count={3} />
        </div>
      </div>
    </section>
  )
}

export default ProductDescription
