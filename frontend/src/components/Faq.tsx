'use client';
import React, { useState } from 'react';

const FaqItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`faq-item ${isOpen ? 'active' : ''}`}>
      <div className="faq-question" onClick={() => setIsOpen(!isOpen)}>
        {question}
        <span>{isOpen ? '−' : '+'}</span>
      </div>
      <div className="faq-answer" style={{ display: isOpen ? 'block' : 'none' }}>
        {answer}
      </div>
    </div>
  );
};

const Faq = () => {
  const faqs = [
    {
      question: '¿Necesito experiencia previa en Azure?',
      answer: 'No necesitas ser experto. Solo conocimientos básicos de programación y conceptos de cloud. Empezamos desde cero con cada patrón.',
    },
    {
      question: '¿Las clases quedan grabadas?',
      answer: 'Sí, todas las clases se graban y tendrás acceso de por vida. Puedes verlas cuantas veces quieras.',
    },
    {
      question: '¿Hay garantía de devolución?',
      answer: 'Sí, tienes 7 días de garantía total. Si no estás satisfecho, te devolvemos el 100% de tu dinero sin preguntas.',
    },
    {
      question: '¿Puedo pagar en cuotas?',
      answer: 'Sí, puedes pagar en 2 cuotas de S/310 o 3 cuotas de S/210, todas sin intereses.',
    },
  ];

  return (
    <section className="faq">
      <div className="container">
        <h2 className="section-title">❓ Preguntas Frecuentes</h2>
        {faqs.map((faq, index) => (
          <FaqItem key={index} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </section>
  );
};

export default Faq;
