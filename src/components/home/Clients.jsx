import BrandLogo from '../BrandLogo'
import { brandLogos } from '../../data/brands'

// Shop sayfasında zemin gri olduğu için arka planı dışarıdan alıyor.
function Clients({ className = 'bg-white' }) {
  return (
    <section className={`flex flex-col w-full ${className}`}>
      <div className="flex flex-col md:flex-row md:justify-center items-center gap-[60px] md:gap-[30px] w-full max-w-[1050px] mx-auto px-6 py-[50px] text-text-second">
        {brandLogos.map((brand) => (
          <BrandLogo
            key={brand.name}
            viewBox={brand.viewBox}
            path={brand.path}
            className="h-[50px] md:h-[34px] w-auto"
          />
        ))}
      </div>
    </section>
  )
}

export default Clients
