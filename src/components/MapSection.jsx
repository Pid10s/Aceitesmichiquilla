import React from 'react'

const MapSection = () => {
  return (
    <section className="map-section">
      <div className="container">
        <h2 className="section-title">Visita Nuestra Tienda</h2>
        <div className="map-container">
          <div className="map-info">
            <h3>Nuestra Ubicación</h3>
            <p><i className="fas fa-map-marker-alt"></i> C. Domínguez de la Haza, 41410 Carmona, Sevilla</p>
            <p><i className="fas fa-phone"></i> 633 12 75 04</p>
            <p><i className="fas fa-envelope"></i> aceitesmichiquilla@gmail.com</p>
            <p><i className="fas fa-clock"></i> Lunes a Viernes: 9:00 - 18:00</p>
            <p><i className="fas fa-clock"></i> Sábados: 10:00 - 14:00</p>
          </div>
          <div className="map-embed">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3166.5369304044293!2d-5.638665!3d37.47165400000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd128de8a15c8f8d%3A0x806da68a5cf57143!2sACEITES%20MI%20CHIQUILLA!5e0!3m2!1ses!2ses!4v1761902157633!5m2!1ses!2ses" 
              width="100%" 
              height="450" 
              style={{border: 0}} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de Aceites Michiquilla"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MapSection