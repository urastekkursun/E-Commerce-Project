// image yerine variant: Placeholder bileşeni bu sayıya göre geometrik bir kompozisyon çizer.
// Bestseller bölümü tasarımda 10 kart gösteriyor; kompozisyonlar dönüşümlü kullanılıyor.
export const bestsellerProducts = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  title: 'Graphic Design',
  category: 'English Department',
  oldPrice: '$16.48',
  newPrice: '$6.48',
  variant: i,
}))

export const shopProducts = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  title: 'Graphic Design',
  category: 'English Department',
  oldPrice: '$16.48',
  newPrice: '$6.48',
  variant: i,
}))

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
