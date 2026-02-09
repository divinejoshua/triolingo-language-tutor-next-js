'use client';

import { useEffect, useState } from 'react';

interface ToastProps {
  message: string;
  type: 'correct' | 'incorrect';
  onClose: () => void;
  duration?: number;
}

export default function Toast({ message, type, onClose, duration = 2000 }: ToastProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300); // Wait for animation to finish
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div
      className={`
        fixed bottom-0 left-0 right-0 p-6 text-center font-bold text-xl
        transition-transform duration-300 z-50
        ${type === 'correct' ? 'bg-white text-black' : 'bg-[#333] text-white'}
        ${isVisible ? 'translate-y-0' : 'translate-y-full'}
      `}
    >
      {message}
    </div>
  );
}
