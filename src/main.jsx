import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Section from './Section.jsx'
import PopularProducts from './Products.jsx'
import ContactSection from './Contact.jsx'
import Footer from './Footer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Section />
    <PopularProducts />
    <ContactSection />
    <Footer />
  </StrictMode>,
)
