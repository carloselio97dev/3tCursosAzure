
'use client';
import React from 'react';

const FooterCta = () => {
  return (
    <section className="footer-cta">
      <div className="container">
        <h2 className="footer-title">🚀 Es Hora de Transformar Tu Carrera</h2>
        <p style={{ fontSize: '1.2em', marginBottom: '30px' }}>
          No dejes pasar esta oportunidad. Los cupos son limitados y el precio especial termina pronto.
        </p>
        <div className="guarantee">
          <h3 style={{ fontSize: '1.5em', marginBottom: '15px' }}>🛡️ Garantía Total</h3>
          <p>Si en 7 días no estás 100% satisfecho, te devolvemos todo tu dinero. Sin preguntas.</p>
        </div>
        <a href="#" className="cta-button" onClick={() => console.log('trackAndRedirect("Footer_CTA")')} style={{ fontSize: '1.5em', padding: '25px 50px' }}>
          📱 ASEGURAR MI CUPO AHORA
        </a>
        <p style={{ marginTop: '30px', opacity: 0.9 }}>
          ⚡ Solo quedan 7 cupos - 3 personas están viendo esto ahora
        </p>
      </div>
    </section>
  );
};

export default FooterCta;
