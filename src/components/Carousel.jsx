import React, { useState, useEffect } from 'react'

const Carousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      title: "Producto 100% Natural",
      description: "Disfruta de los beneficios de la naturaleza en su estado más puro",
      image: "img/imagen3.jpg",
      alt: "Cosecha de aceitunas frescas de varios colores"
    },
    {
      title: "Calidad Garantizada",
      description: "Nuestros productos pasan por rigurosos controles de calidad",
      image: "img/imagen1.jpg",
      alt: "Primer plano de un manto de aceitunas de alta calidad"
    },
    {
      title: "Extracción en frío",
      description: "Obtenido solo por presión en frío, conserva todo el aroma, sabor y nutrientes naturales del fruto. Máxima calidad y pureza.",
      image: "img/imagen2.jpg",
      alt: "Aceitunas maduras en una rama de olivo"
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [slides.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  return (
    <section id="inicio" className="carousel-section">
      <div className="carousel-container">
        {slides.map((slide, index) => (
          <div 
            key={index}
            className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
          >
            <div className="carousel-content">
              <h2>{slide.title}</h2>
              <p>{slide.description}</p>
            </div>
            <div className="carousel-image">
              <img src={slide.image} alt={slide.alt} loading="lazy" />
            </div>
          </div>
        ))}
        
        <div className="carousel-controls">
          <button className="carousel-prev" onClick={prevSlide}>
            <i className="fas fa-chevron-left"></i>
          </button>
          <button className="carousel-next" onClick={nextSlide}>
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
        
        <div className="carousel-indicators">
          {slides.map((_, index) => (
            <span 
              key={index}
              className={`indicator ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
            ></span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Carousel