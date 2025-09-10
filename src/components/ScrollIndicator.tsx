import React from 'react';
import { motion } from 'framer-motion';
interface ScrollIndicatorProps {
  direction?: 'down' | 'right' | 'left';
  color?: string;
  size?: number;
}
export const ScrollIndicator = ({
  direction = 'down',
  color = 'white',
  size = 40
}: ScrollIndicatorProps) => {
  const variants = {
    down: {
      y: [0, 10, 0],
      transition: {
        repeat: Infinity,
        duration: 1.5
      }
    },
    right: {
      x: [0, 10, 0],
      transition: {
        repeat: Infinity,
        duration: 1.5
      }
    },
    left: {
      x: [0, -10, 0],
      transition: {
        repeat: Infinity,
        duration: 1.5
      }
    }
  };
  return <motion.div animate={variants[direction]} className="flex justify-center items-center">
      {direction === 'down' && <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 5V19M12 19L19 12M12 19L5 12" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>}
      {direction === 'right' && <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>}
      {direction === 'left' && <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M19 12H5M5 12L12 5M5 12L12 19" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>}
    </motion.div>;
};