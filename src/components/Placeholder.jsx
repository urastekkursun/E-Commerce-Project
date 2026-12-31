import { Image as ImageIcon } from 'lucide-react'

// Gerçek fotoğraflar gelene kadar yerlerini tutan gri kutu.
// Üstüne ortalanmış yazı gelen yerlerde ikon showIcon={false} ile gizlenir.
function Placeholder({ label, className = '', showIcon = true }) {
  return (
    <div
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`flex overflow-hidden bg-muted ${className}`}
    >
      <div className="relative flex w-full h-full">
        {/* Boş svg kutuya fotoğraf gibi ölçü verir; mobil Bestseller kartları genişliğini buradan alır. */}
        <svg viewBox="0 0 1 1" aria-hidden="true" className="w-full h-full" />
        {showIcon && (
          <ImageIcon size={40} aria-hidden="true" className="absolute inset-0 m-auto text-white" />
        )}
      </div>
    </div>
  )
}

export default Placeholder
