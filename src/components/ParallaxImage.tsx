import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
interface ParallaxImageProps {
  src: string;
  alt: string;
  speed?: number;
  className?: string;
}
export const ParallaxImage = ({
  src,
  alt,
  speed = 0.5,
  className = ''
}: ParallaxImageProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const {
    scrollYProgress
  } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', `${speed * 100}%`]);
  return <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{
      y
    }} className="w-full h-full">
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      </motion.div>
    </div>;
};