import React from 'react'

const ProductSection = () => {
  const features = [
    "100% Natural",
    "Sin conservantes",
    "Extracción en frío",
    "Certificado orgánico"
  ]

  return (
    <section id="producto" className="product-section">
      <div className="container">
        <h2 className="section-title">Nuestro Producto Estrella</h2>
        <div className="product-container">
          <div className="product-image">
            <img 
              className="zoomable-image" 
              src="img/info.jpg" 
              alt="Etiqueta del aceite de oliva virgen extra Mi Chiquilla" 
              loading="lazy" 
            />
          </div>
          <div className="product-details">
            <h3>Aceite Esencial Natural</h3>
            <p className="product-description">
              Aceite de Oliva Virgen Extra de la más alta calidad. Obtenido directamente de aceitunas 
              en su punto óptimo de maduración y mediante extracción en frío. Ideal para usar en crudo, 
              potenciando el sabor de tus platos con su aroma y textura únicos.
            </p>
            <div className="product-features">
              {features.map((feature, index) => (
                <div key={index} className="feature">
                  <i className="fas fa-check-circle"></i>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductSection