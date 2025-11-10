import React, { useState, useEffect } from 'react'

const ImagePopup = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [currentImage, setCurrentImage] = useState('')
  const [scale, setScale] = useState(1)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })

  // Abrir popup
  const openImagePopup = (src) => {
    setCurrentImage(src)
    setIsOpen(true)
    setScale(1)
    setPosition({ x: 0, y: 0 })
  }

  // Cerrar popup
  const closeImagePopup = () => {
    setIsOpen(false)
    setCurrentImage('')
    setScale(1)
    setPosition({ x: 0, y: 0 })
  }

  // Zoom in
  const zoomIn = () => {
    setScale(prev => Math.min(prev + 0.5, 3))
  }

  // Zoom out
  const zoomOut = () => {
    setScale(prev => Math.max(prev - 0.5, 0.5))
  }

  // Reset zoom
  const resetZoom = () => {
    setScale(1)
    setPosition({ x: 0, y: 0 })
  }

  // Manejar drag
  const handleMouseDown = (e) => {
    if (scale > 1) {
      setIsDragging(true)
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y
      })
    }
  }

  const handleMouseMove = (e) => {
    if (isDragging && scale > 1) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      })
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  // Cerrar con ESC
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        closeImagePopup()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  // Agregar event listeners para las imágenes
  useEffect(() => {
    const addZoomListeners = () => {
      // Imágenes en la sección de producto
      const productImages = document.querySelectorAll('.product-image img.zoomable-image')
      productImages.forEach(img => {
        img.addEventListener('click', () => openImagePopup(img.src))
      })

      // Imágenes en la galería
      const galleryImages = document.querySelectorAll('.gallery-item .gallery-thumbnail img')
      galleryImages.forEach(img => {
        img.addEventListener('click', () => openImagePopup(img.src))
      })
    }

    // Esperar a que el DOM esté listo
    setTimeout(addZoomListeners, 100)

    return () => {
      // Cleanup
      const productImages = document.querySelectorAll('.product-image img.zoomable-image')
      const galleryImages = document.querySelectorAll('.gallery-item .gallery-thumbnail img')
      
      productImages.forEach(img => {
        img.removeEventListener('click', () => openImagePopup(img.src))
      })
      galleryImages.forEach(img => {
        img.removeEventListener('click', () => openImagePopup(img.src))
      })
    }
  }, [])

  if (!isOpen) return null

  return (
    <div 
      className="image-popup active" 
      onClick={closeImagePopup}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <span className="close-image-popup" onClick={closeImagePopup}>&times;</span>
      <img 
        className="popup-image" 
        src={currentImage} 
        alt="Imagen ampliada"
        style={{
          transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
          cursor: scale > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default'
        }}
        onClick={(e) => e.stopPropagation()}
        onMouseDown={handleMouseDown}
      />
      <div className="zoom-controls">
        <button onClick={(e) => { e.stopPropagation(); zoomIn(); }}>
          <i className="fas fa-search-plus"></i>
        </button>
        <button onClick={(e) => { e.stopPropagation(); zoomOut(); }}>
          <i className="fas fa-search-minus"></i>
        </button>
        <button onClick={(e) => { e.stopPropagation(); resetZoom(); }}>
          <i className="fas fa-undo"></i>
        </button>
      </div>
    </div>
  )
}

export default ImagePopup