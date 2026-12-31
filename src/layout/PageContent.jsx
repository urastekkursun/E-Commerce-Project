import { Switch, Route } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import ShopPage from '../pages/ShopPage'
import ProductDetailPage from '../pages/ProductDetailPage'
import ContactPage from '../pages/ContactPage'
import TeamPage from '../pages/TeamPage'
import AboutPage from '../pages/AboutPage'
import { PRODUCT_ROUTE } from '../utils/productUrl'

// Sayfa bileşenlerini ve routing tanımlarını tutan layout konteyneri.
function PageContent() {
  return (
    <main className="flex flex-col">
      <Switch>
        <Route exact path="/">
          <HomePage />
        </Route>

        <Route path="/shop">
          <ShopPage />
        </Route>

        <Route exact path={PRODUCT_ROUTE}>
          <ProductDetailPage />
        </Route>

        <Route path="/contact">
          <ContactPage />
        </Route>

        <Route path="/team">
          <TeamPage />
        </Route>

        <Route path="/about">
          <AboutPage />
        </Route>

        {/* Gerçek sayfalarla değiştirilecek yer tutucular */}
        <Route path="/blog">
          <Placeholder title="Blog" />
        </Route>
        <Route path="/pages">
          <Placeholder title="Pages" />
        </Route>
        <Route path="/login">
          <Placeholder title="Login / Register" />
        </Route>

        <Route>
          <Placeholder title="404 — Page Not Found" />
        </Route>
      </Switch>
    </main>
  )
}

function Placeholder({ title }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2.5 py-40 px-6">
      <h1 className="text-h3 text-text-dark text-center">{title}</h1>
      <p className="text-paragraph text-text-second text-center">
        Bu sayfa henüz hazır değil.
      </p>
    </div>
  )
}

export default PageContent
