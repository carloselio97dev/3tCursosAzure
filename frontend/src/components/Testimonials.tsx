
import React from 'react';

const Testimonials = () => {
  return (
    <section className="testimonials">
      <div className="container">
        <h2 className="section-title">⭐ Historias de Éxito</h2>
        <div className="testimonial-card">
          <span className="quote-icon">&ldquo;</span>
          <p className="testimonial-text">
            Implementé el patrón de Cache-Aside y reduje los costos de mi empresa en S/3,000 mensuales.
            El curso se pagó solo en la primera semana.
          </p>
          <div className="testimonial-author">Carlos M. - Arquitecto Senior en Interbank</div>
        </div>
        <div className="testimonial-card">
          <span className="quote-icon">&ldquo;</span>
          <p className="testimonial-text">
            Pasé de ganar S/2,500 a S/4,200 en solo 2 meses después del curso.
            Los proyectos del portafolio fueron clave en mi nueva entrevista.
          </p>
          <div className="testimonial-author">María L. - DevOps Engineer en Rappi</div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
