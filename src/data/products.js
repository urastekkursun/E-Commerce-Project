// image yerine variant: Placeholder bileşeni bu sayıya göre geometrik bir kompozisyon çizer.
const products = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  title: 'Graphic Design',
  category: 'English Department',
  oldPrice: '$16.48',
  newPrice: '$6.48',
  variant: i,
  // Buradan aşağısını yalnızca detay sayfası kullanıyor.
  galleryVariants: [i, i + 1],
  rating: 4,
  reviewCount: 10,
  availability: 'In Stock',
  description:
    'Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official consequent door ENIM RELIT Mollie. Excitation venial consequent sent nostrum met.',
  colors: ['bg-primary', 'bg-[#2DC071]', 'bg-alert', 'bg-text-dark'],
}))

// Bestseller bölümü tasarımda 10 kart gösteriyor; kompozisyonlar dönüşümlü kullanılıyor.
export const bestsellerProducts = products.slice(0, 10)

export const shopProducts = products

// Adresten gelen numara yazı olduğu için id de yazıya çevrilip karşılaştırılıyor.
export const getProductById = (productId) =>
  products.find((product) => String(product.id) === productId)

export const shopCategories = Array.from({ length: 5 }, (_, i) => ({
  id: i + 1,
  title: 'CLOTHS',
  count: 5,
  variant: i,
}))

export const shopCards = [
  { id: 1, title: 'MEN', variant: 0, size: 'large' },
  { id: 2, title: 'WOMEN', variant: 1, size: 'small' },
  { id: 3, title: 'ACCESSORIES', variant: 2, size: 'small' },
]
