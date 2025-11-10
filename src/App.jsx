import React, { useState } from 'react'
import { useDarkMode } from './hooks/useDarkMode'
import Navbar from './components/Navbar.jsx'
import Carousel from './components/Carousel.jsx'
import ProductSection from './components/ProductSection.jsx'
import SizesSection from './components/SizesSection.jsx'
import GallerySection from './components/GallerySection.jsx'
import BenefitsSection from './components/BenefitsSection.jsx'
import MapSection from './components/MapSection.jsx'
import Footer from './components/Footer.jsx'
import ContactPopup from './components/ContactPopup.jsx'
import SizePopup from './components/SizePopup.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import ImagePopup from './components/ImagePopup.jsx' // ← AÑADE ESTA LÍNEA
import './styles/App.css'

function App() {
  const [isDarkMode, toggleDarkMode] = useDarkMode()
  const [isContactPopupOpen, setIsContactPopupOpen] = useState(false)
  const [isSizePopupOpen, setIsSizePopupOpen] = useState(false)
  const [selectedSize, setSelectedSize] = useState(null)

  const handleOpenContactPopup = () => {
    setIsContactPopupOpen(true)
  }

  const handleCloseContactPopup = () => {
    setIsContactPopupOpen(false)
  }

  const handleOpenSizePopup = (sizeId) => {
    setSelectedSize(sizeId)
    setIsSizePopupOpen(true)
  }

  const handleCloseSizePopup = () => {
    setIsSizePopupOpen(false)
    setSelectedSize(null)
  }

  return (
    <div className="App">
      <Navbar 
        isDarkMode={isDarkMode} 
        toggleDarkMode={toggleDarkMode}
        onOpenContactPopup={handleOpenContactPopup}
      />
      
      <Carousel />
      <ProductSection />
      <SizesSection onOpenSizePopup={handleOpenSizePopup} />
      <GallerySection />
      <BenefitsSection />
      <MapSection />
      
      <Footer onOpenContactPopup={handleOpenContactPopup} />
      <WhatsAppButton />
      
      <ContactPopup 
        isOpen={isContactPopupOpen} 
        onClose={handleCloseContactPopup} 
      />
      
      <SizePopup 
        isOpen={isSizePopupOpen}
        onClose={handleCloseSizePopup}
        selectedSize={selectedSize}
      />

      {/* AÑADE ESTA LÍNEA */}
      <ImagePopup />
    </div>
  )
}

export default App