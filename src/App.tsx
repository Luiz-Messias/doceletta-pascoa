/* ============================================================
   App.tsx — Root Component
   ============================================================ */
import Hero from './sections/Hero'
import Products from './sections/Products'
import Info from './sections/Info'
import Footer from './sections/Footer'
import './App.css'

export default function App() {
  return (
    <>
      <Hero />
      <Products />
      <Info />
      <Footer />
    </>
  )
}
