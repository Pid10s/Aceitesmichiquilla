import React from 'react'

const GallerySection = () => {
  const shorts = [
    {
      url: "https://youtube.com/shorts/FV6AUVfAGrU?si=A-mOFGtTQfIBKj3Q",
      text: "Donde estamos"
    },
    {
      url: "https://youtube.com/shorts/vEseS7MLm8w?si=Cff942usXK2cxivL",
      text: "Nuestro producto"
    },
    {
      url: "https://www.youtube.com/shorts/gGprkOr9b8E",
      text: "Sello de calidad"
    }
  ]

  const galleryItems = [
    {
      image: "img/proceso-artesanal.jpg",
      alt: "Máquina cosechadora en un campo de olivos",
      title: "Proceso Artesanal"
    },
    {
      image: "img/calidad-premium.jpg",
      alt: "Aceitunas verdes en una rama de olivo",
      title: "Calidad Premium"
    },
    {
      image: "img/envase-tradicional.jpg",
      alt: "Botellas de aceite Michiquilla junto a cestas de esparto",
      title: "Envase Tradicional"
    }
  ]

  return (
    <section id="galeria" className="gallery-section">
      <div className="container">
        <h2 className="section-title">Nuestra Galería</h2>
        
        {/* Botones de Shorts */}
        <div className="shorts-container">
          <h3 className="shorts-title">Nuestros Shorts</h3>
          <div className="shorts-buttons">
            {shorts.map((short, index) => (
              <a 
                key={index}
                href={short.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="short-button"
              >
                <i className="fab fa-youtube"></i>
                <span>{short.text}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Galería de Imágenes */}
        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <div 
              key={index}
              className="gallery-item" 
              data-type="image" 
              data-src={item.image}
            >
              <div className="gallery-thumbnail">
                <img src={item.image} alt={item.alt} loading="lazy" />
                <div className="zoom-button">
                  <i className="fas fa-search-plus"></i>
                </div>
              </div>
              <h3>{item.title}</h3>
            </div>
          ))}
        </div>

        {/* Botón de YouTube */}
        <div className="youtube-button-container">
          <a 
            href="https://www.youtube.com/@ACEITESMICHIQUILLA" 
            target="_blank" 
            rel="noopener noreferrer"
            className="youtube-button"
          >
            <i className="fab fa-youtube"></i>
            <span>Visita nuestro canal de YouTube</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default GallerySection