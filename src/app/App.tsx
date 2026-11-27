import { Route, Routes } from 'react-router-dom'
import { BagProvider } from '../features/bag/BagContext'
import { BagPage } from '../features/bag/BagPage'
import { CatalogPage } from '../features/catalog/CatalogPage'
import { ProductPage } from '../features/catalog/ProductPage'
import { CheckoutPage } from '../features/checkout/CheckoutPage'
import { HomePage } from '../features/home/HomePage'
import { InfoPage, NotFoundPage } from '../features/info/InfoPage'
import { SavedProvider } from '../features/saved/SavedContext'
import { SavedPage } from '../features/saved/SavedPage'
import { StoreLayout } from './StoreLayout'

export function App() {
  return <BagProvider><SavedProvider>
    <Routes>
      <Route element={<StoreLayout />}>
        <Route index element={<HomePage />} />
        <Route path="shop" element={<CatalogPage />} />
        <Route path="products/:id" element={<ProductPage />} />
        <Route path="saved" element={<SavedPage />} />
        <Route path="bag" element={<BagPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="info/:topic" element={<InfoPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  </SavedProvider></BagProvider>
}
