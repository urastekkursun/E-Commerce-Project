import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'
import Clients from '../components/home/Clients'
import ProductGallery from '../components/product/ProductGallery'
import ProductInfo from '../components/product/ProductInfo'
import ProductDescription from '../components/product/ProductDescription'
import RelatedProducts from '../components/product/RelatedProducts'
import { getProductById } from '../data/products'

function ProductDetailPage() {
  const { productId } = useParams()
  const product = getProductById(productId)

  // Aşağıdaki bir karta tıklanınca yeni ürün sayfanın başından açılsın.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [productId])

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-40 px-6">
        <h1 className="text-h3 text-text-dark text-center">Ürün bulunamadı</h1>
      </div>
    )
  }

  return (
    <div className="flex flex-col">
      <section className="flex flex-col w-full bg-light-gray">
        <div className="flex flex-col w-full max-w-[396px] md:max-w-[1098px] mx-auto px-6 pb-12">
          <div className="flex flex-row justify-center md:justify-start pt-6 pb-[72px] md:pb-6">
            <Breadcrumb linkToShop />
          </div>
          <div className="flex flex-col md:flex-row items-start gap-[30px]">
            {/* key: ürün değişince galeri ilk görselden başlar */}
            <ProductGallery
              key={product.id}
              variants={product.galleryVariants}
              title={product.title}
            />
            <ProductInfo product={product} />
          </div>
        </div>
      </section>

      <ProductDescription variant={product.variant + 2} reviewCount={product.reviewCount} />
      <RelatedProducts currentProductId={product.id} />
      <Clients className="bg-light-gray" />
    </div>
  )
}

export default ProductDetailPage
