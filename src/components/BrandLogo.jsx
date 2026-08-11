// fill="currentColor" sayesinde renk Tailwind text-* utility'siyle verilir.
function BrandLogo({ viewBox, path, className }) {
  return (
    <svg viewBox={viewBox} fill="currentColor" role="img" aria-hidden="true" className={className}>
      <path d={path} />
    </svg>
  )
}

export default BrandLogo
