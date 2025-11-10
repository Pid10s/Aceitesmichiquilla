import React from 'react'

const SizePopup = ({ isOpen, onClose, selectedSize }) => {
  const sizeInfo = {
    'small': {
      name: 'Tamaño Pequeño - 250ml',
      image: 'img/bottle-small.jpg',
      volume: '250ml',
      description: 'Nuestra presentación más compacta, ideal para principiantes o para quienes desean probar nuestro aceite. Perfecto para uso personal y fácil de transportar. Este formato es excelente para descubrir los beneficios de nuestro aceite de oliva virgen extra.'
    },
    'medium': {
      name: 'Tamaño Mediano - 500ml',
      image: 'img/logo99999.png',
      volume: '500ml',
      description: 'Nuestro formato más popular, perfecto para uso regular en el hogar. Proporciona la cantidad ideal para un consumo mensual de una familia pequeña o para uso personal frecuente. Mantiene el aceite fresco durante todo su uso.'
    },
    'large': {
      name: 'Tamaño Grande - 750ml',
      image: 'img/bottle-large.jpg',
      volume: '750ml',
      description: 'Una opción excelente para familias o amantes del aceite de oliva. Este formato es ideal para hogares donde el consumo de aceite es frecuente, ofreciendo un equilibrio perfecto entre cantidad y practicidad.'
    },
    'xlarge': {
      name: 'Tamaño Familiar - 1000ml',
      image: 'img/bottle-xlarge.jpg',
      volume: '1000ml',
      description: 'Nuestra presentación más grande, perfecta para negocios de hostelería o familias numerosas. Ideal para quienes aprecian nuestro aceite y lo utilizan frecuentemente. Ofrece la mejor relación calidad-cantidad.'
    }
  }

  if (!isOpen || !selectedSize) return null

  const size = sizeInfo[selectedSize]

  return (
    <div id="sizePopup" className="popup" style={{ display: 'flex' }}>
      <div className="popup-content">
        <span className="close-popup" onClick={onClose}>&times;</span>
        <div className="product-popup-container">
          <div className="product-popup-image">
            <img id="popupSizeImage" src={size.image} alt="Tamaño del Producto" />
          </div>
          <div className="product-popup-info">
            <h2 id="popupSizeName">{size.name}</h2>
            <p className="product-size" id="popupSizeVolume">Volumen: {size.volume}</p>
            <p className="product-full-description" id="popupSizeDescription">
              {size.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SizePopup