// Bölüm başlıkları: üstte küçük tagline, ortada başlık, altta açıklama.
// tagline mobilde gizlenebiliyor (Bestseller bölümü tasarımda öyle).
function SectionHeading({
  tagline,
  title,
  description,
  hideTaglineOnMobile = false,
  taglineClassName = 'text-h4 text-text-second',
  titleClassName = 'text-h3 text-text-dark',
  descriptionClassName = 'max-w-[347px]',
}) {
  return (
    <div className="flex flex-col items-center gap-2.5 text-center">
      {tagline && (
        <p className={`${hideTaglineOnMobile ? 'hidden md:block' : ''} ${taglineClassName}`}>
          {tagline}
        </p>
      )}
      <h2 className={titleClassName}>{title}</h2>
      {description && (
        <p className={`text-paragraph text-text-second ${descriptionClassName}`}>{description}</p>
      )}
    </div>
  )
}

export default SectionHeading
