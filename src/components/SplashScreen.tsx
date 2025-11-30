import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import earthImage from 'figma:asset/e5b02d559561d0dd14c26edea8ffcff1448b06a8.png';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 13000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 bg-black flex items-center justify-center z-50"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        className="flex flex-col items-center justify-center space-y-6"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ 
          duration: 1.2, 
          ease: "easeOut",
          delay: 0.2 
        }}
      >
        <motion.div
          className="relative"
          animate={{ 
            scale: [1, 1.05, 1],
            rotateY: [0, 360]
          }}
          transition={{ 
            duration: 10,
            ease: "easeInOut",
            times: [0, 0.5, 1],
            repeat: 0
          }}
        >
          <img
            src={earthImage}
            alt="India on Earth"
            className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 object-contain"
          />
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-orange-500/20 via-transparent to-green-500/20"></div>
        </motion.div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl mb-2">Samvidhaan Gyan</h1>
          <p className="text-gray-300 text-sm sm:text-base">Constitutional Learning Platform</p>
        </motion.div>

        <motion.div
          className="flex space-x-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <motion.div
            className="w-3 h-3 bg-orange-500 rounded-full"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
          />
          <motion.div
            className="w-3 h-3 bg-white rounded-full"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
          />
          <motion.div
            className="w-3 h-3 bg-green-500 rounded-full"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
