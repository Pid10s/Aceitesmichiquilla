import React from 'react'

const BenefitsSection = () => {
  const benefits = [
    {
      icon: 'fas fa-spa',
      title: 'Relajación',
      description: 'Ayuda a reducir el estrés y promover la relajación mental.'
    },
    {
      icon: 'fas fa-heart',
      title: 'Salud',
      description: 'Fortalece el sistema inmunológico y mejora la salud general.'
    },
    {
      icon: 'fas fa-leaf',
      title: 'Natural',
      description: 'Ingredientes 100% naturales sin químicos dañinos.'
    },
    {
      icon: 'fas fa-recycle',
      title: 'Sostenible',
      description: 'Producido con métodos sostenibles que respetan el medio ambiente.'
    }
  ]

  return (
    <section id="beneficios" className="benefits-section">
      <div className="container">
        <h2 className="section-title">Beneficios de Nuestro Producto</h2>
        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div key={index} className="benefit-card">
              <div className="benefit-icon">
                <i className={benefit.icon}></i>
              </div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BenefitsSection