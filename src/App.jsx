import { Routes, Route } from 'react-router-dom'
import { CallbackProvider } from './context/CallbackContext'
import Layout from './components/layout/Layout'
import CallbackModal from './components/ui/CallbackModal'
import Home from './pages/Home'
import Products from './pages/Products'
import Category from './pages/Category'
import ProductDetails from './pages/ProductDetails'
import About from './pages/About'
import Portfolio from './pages/Portfolio'
import Customers from './pages/Customers'
import Contacts from './pages/Contacts'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <CallbackProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:slug" element={<Category />} />
          <Route path="/products/:slug/:id" element={<ProductDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
      <CallbackModal />
    </CallbackProvider>
  )
}
