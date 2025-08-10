'use client';
import React, { useState, useEffect } from 'react';

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00',
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const endDate = new Date();
      endDate.setDate(endDate.getDate() + 2); // 2 days from now
      endDate.setHours(23, 59, 59);

      const now = new Date();
      const diff = endDate.getTime() - now.getTime();

      if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        setTimeLeft({
          days: String(days).padStart(2, '0'),
          hours: String(hours).padStart(2, '0'),
          minutes: String(minutes).padStart(2, '0'),
          seconds: String(seconds).padStart(2, '0'),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="countdown">
      <div className="container">
        <h3 className="countdown-title">⏰ OFERTA ESPECIAL TERMINA EN:</h3>
        <div className="timer">
          <div className="timer-block">
            <div className="timer-number" id="days">{timeLeft.days}</div>
            <div className="timer-label">DÍAS</div>
          </div>
          <div className="timer-block">
            <div className="timer-number" id="hours">{timeLeft.hours}</div>
            <div className="timer-label">HORAS</div>
          </div>
          <div className="timer-block">
            <div className="timer-number" id="minutes">{timeLeft.minutes}</div>
            <div className="timer-label">MINUTOS</div>
          </div>
          <div className="timer-block">
            <div className="timer-number" id="seconds">{timeLeft.seconds}</div>
            <div className="timer-label">SEGUNDOS</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Countdown;
