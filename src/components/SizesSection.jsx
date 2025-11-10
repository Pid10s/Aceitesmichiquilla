import React from 'react'

const SizesSection = ({ onOpenSizePopup }) => {
  const sizes = [
    {
      id: 'small',
      name: 'Tamaño Pequeño',
      description: 'Perfecto para probar nuestro aceite',
      image: 'img/logo99999.png',
      alt: 'Botella de aceite Michiquilla de 500ml'
    },
    {
      id: 'medium',
      name: 'Tamaño Mediano',
      description: 'Ideal para uso personal regular',
      image: 'img/bottle-medium.jpg',
      alt: 'Botella mediana de aceite Michiquilla'
    },
    {
      id: 'large',
      name: 'Tamaño Grande',
      description: 'Para uso familiar o frecuente',
      image: 'img/bottle-large.jpg',
      alt: 'Botella grande de aceite Michiquilla'
    },
    {
      id: 'xlarge',
      name: 'Tamaño Familiar',
      description: 'La mejor opción para negocios',
      image: 'img/bottle-xlarge.jpg',
      alt: 'Botella familiar de aceite Michiquilla'
    }
  ]

  return (
    <section id="tamaños" className="sizes-section">
      <div className="container">
        <h2 className="section-title">Elige Tu Tamaño Ideal</h2>
        <div className="sizes-container">
          <div className="sizes-grid">
            {sizes.map((size) => (
              <div key={size.id} className="size-card">
                <div className="size-image">
                  <img src={size.image} alt={size.alt} loading="lazy" />
                </div>
                <div className="size-info">
                  <h3 className="size-name">{size.name}</h3>
                  <p className="size-description">{size.description}</p>
                  <button 
                    className="size-select-button" 
                    onClick={() => onOpenSizePopup(size.id)}
                  >
                    Ver Detalles
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default SizesSection