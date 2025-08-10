
'use client';
import React, { useState } from 'react';

const LeadForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(event.target as HTMLFormElement);
    const data = Object.fromEntries(formData);

    // fbq('track', 'Lead', { ... });
    localStorage.setItem('leadData', JSON.stringify(data));

    setTimeout(() => {
      // trackAndRedirect('Lead_Form');
      setIsSubmitting(false);
      setIsSubmitted(true);

      setTimeout(() => {
        alert('¡Gracias por registrarte! Te contactaremos en WhatsApp en los próximos minutos.');
      }, 500);
    }, 2000);
  };

  return (
    <section className="lead-form" id="register">
      <div className="container">
        <div className="form-container">
          <h3 className="form-title">🎁 Regalo: Guía Azure 2025</h3>
          <p className="form-subtitle">
            Descarga GRATIS la guía &ldquo;10 Comandos de Azure que te harán ganar S/500 más al mes&rdquo;
          </p>
          <form id="leadForm" onSubmit={handleFormSubmit}>
            <div className="form-group">
              <label className="form-label">Nombre Completo</label>
              <input type="text" className="form-input" name="name" required />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input type="email" className="form-input" name="email" required />
            </div>
            <div className="form-group">
              <label className="form-label">WhatsApp</label>
              <input type="tel" className="form-input" name="phone" placeholder="+51 999 999 999" required />
            </div>
            <button type="submit" className="form-button" disabled={isSubmitting || isSubmitted}>
              {isSubmitting ? (
                <><span className="loading"></span> Procesando...</>
              ) : isSubmitted ? (
                '✅ ¡Registro exitoso!'
              ) : (
                'DESCARGAR GUÍA + INFO DEL CURSO'
              )}
            </button>
          </form>
          <p style={{ marginTop: '20px', color: '#999', fontSize: '0.9em' }}>
            🔒 Tus datos están seguros. No spam.
          </p>
        </div>
      </div>
    </section>
  );
};

export default LeadForm;
