// Ürün detay adresi yalnızca burada tanımlı. T16'da adres değişince bu dosya güncellenecek.
export const PRODUCT_ROUTE = '/product/:productId'

export const getProductUrl = (product) => `/product/${product.id}`
