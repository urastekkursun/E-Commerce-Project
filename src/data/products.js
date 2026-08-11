import product1 from '../assets/images/product-1.jpg'
import product2 from '../assets/images/product-2.jpg'
import product3 from '../assets/images/product-3.jpg'
import product4 from '../assets/images/product-4.jpg'
import product5 from '../assets/images/product-5.jpg'
import shopCard1 from '../assets/images/shop-card-1.jpg'
import shopCard2 from '../assets/images/shop-card-2.jpg'
import shopCard3 from '../assets/images/shop-card-3.jpg'

const covers = [product1, product2, product3, product4, product5]

// Bestseller bölümü tasarımda 10 kart gösteriyor; 5 görsel dönüşümlü kullanılıyor.
export const bestsellerProducts = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  title: 'Graphic Design',
  category: 'English Department',
  oldPrice: '$16.48',
  newPrice: '$6.48',
  image: covers[i % covers.length],
}))

export const shopCards = [
  { id: 1, title: 'MEN', image: shopCard1, size: 'large' },
  { id: 2, title: 'WOMEN', image: shopCard2, size: 'small' },
  { id: 3, title: 'ACCESSORIES', image: shopCard3, size: 'small' },
]
