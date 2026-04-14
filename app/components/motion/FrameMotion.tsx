'use client'
import { motion } from 'framer-motion';
import React from 'react';

function FrameMotion({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ 
        once: false,        // ← This allows reanimation every time it enters view
        amount: 0.3,        // Optional: trigger when 30% of the element is visible (adjust as needed)
        margin: "-50px"     // Optional: trigger a bit earlier/later
      }}
      transition={{
        duration: 0.3,
        ease: "easeOut",
        delay: 0.2
      }}
    >
      {children}
    </motion.div>
  );
}

export default FrameMotion;