'use client';

import React, { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const TARGET_DATE = new Date('2025-07-01T00:00:00');

const CountdownTimer: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: '--',
    hours: '--',
    minutes: '--',
    seconds: '--',
  });

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date().getTime();
      const distance = TARGET_DATE.getTime() - now;

      if (distance <= 0) {
        setTimeLeft({
          days: '00',
          hours: '00',
          minutes: '00',
          seconds: '00',
        });
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24)).toString().padStart(2, '0');
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)).toString().padStart(2, '0');
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
      const seconds = Math.floor((distance % (1000 * 60)) / 1000).toString().padStart(2, '0');

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateTimer(); // initial
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-12 text-center bg-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-3 justify-center mb-4"
      >
        <Clock className="w-6 h-6 text-blue-500" />
        <p className="text-xl font-semibold text-gray-800">
          Next Batch Starts In:
        </p>
      </motion.div>

      <div className="flex justify-center gap-4 mt-4">
        {Object.entries(timeLeft).map(([unit, value]) => (
          <div
            key={unit}
            className="bg-blue-100 rounded-lg px-4 py-2 w-20 text-center shadow-sm"
          >
            <p className="text-2xl font-bold text-blue-700">{value}</p>
            <p className="text-xs uppercase tracking-wider text-blue-800">{unit}</p>
          </div>
        ))}
      </div>

      <p className="text-gray-600 mt-6">Enroll early to secure your seat!</p>
    </section>
  );
};

export default CountdownTimer;
