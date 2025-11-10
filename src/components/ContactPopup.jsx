import React, { useState } from 'react'

const ContactPopup = ({ isOpen, onClose }) => {
  const [formStatus, setFormStatus] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    
    try {
      const response = await fetch('https://formspree.io/f/xwpwdagg', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      })

      if (response.ok) {
        setFormStatus('success')
        e.target.reset()
        setTimeout(() => {
          setFormStatus('')
          onClose()
        }, 3000)
      } else {
        setFormStatus('error')
      }
    } catch (error) {
      setFormStatus('error')
      console.error('Error al enviar el formulario:', error)
    }
  }

  if (!isOpen) return null

  return (
    <div id="contactPopup" className="popup" style={{ display: 'flex' }}>
      <div className="popup-content">
        <span className="close-popup" onClick={onClose}>&times;</span>
        <h2 className="section-title" style={{ marginBottom: '20px' }}>Contacta con Nosotros</h2>
        <p className="section-subtitle" style={{ marginBottom: '20px' }}>
          Rellena el formulario y te responderemos lo antes posible.
        </p>
        
        <form className="form" onSubmit={handleSubmit}>
          <div className="flex">
            <label>
              <input required placeholder="" type="text" className="input" name="nombre" />
              <span>Nombre</span>
            </label>
            <label>
              <input required placeholder="" type="text" className="input" name="apellido" />
              <span>Apellido</span>
            </label>
          </div>
          <label>
            <input required placeholder="" type="email" className="input" name="email" />
            <span>Correo electrónico</span>
          </label>
          <label>
            <input required type="tel" placeholder="" className="input" name="telefono" />
            <span>Teléfono de contacto</span>
          </label>
          <label>
            <textarea required rows="3" placeholder="" className="input01" name="mensaje"></textarea>
            <span>Mensaje</span>
          </label>
          <button type="submit" className="fancy">
            <span className="text">Enviar mensaje</span>
          </button>
        </form>

        {/* Mensajes de estado */}
        {formStatus === 'success' && (
          <div className="message success">
            ¡Mensaje enviado con éxito! Te contactaremos pronto.
          </div>
        )}
        {formStatus === 'error' && (
          <div className="message error">
            Hubo un error al enviar el mensaje. Por favor, inténtalo de nuevo.
          </div>
        )}
      </div>
    </div>
  )
}

export default ContactPopup