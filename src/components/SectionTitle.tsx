import React from 'react';
import { motion } from 'framer-motion';
interface SectionTitleProps {
  title: string;
  subtitle?: string;
  light?: boolean;
  alignment?: 'left' | 'center' | 'right';
  className?: string;
}
export const SectionTitle = ({
  title,
  subtitle,
  light = false,
  alignment = 'center',
  className = ''
}: SectionTitleProps) => {
  const alignmentClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  };
  const titleVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    }
  };
  const subtitleVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.2,
        ease: 'easeOut'
      }
    }
  };
  const decorationVariants = {
    hidden: {
      width: 0
    },
    visible: {
      width: '60px',
      transition: {
        duration: 0.8,
        delay: 0.4,
        ease: 'easeOut'
      }
    }
  };
  return <div className={`${alignmentClasses[alignment]} ${className}`}>
      <motion.h2 className={`font-cormorant text-3xl md:text-4xl lg:text-5xl font-semibold mb-2 ${light ? 'text-[#e3d3ba]' : 'text-[#1c1814]'}`} initial="hidden" whileInView="visible" viewport={{
      once: true,
      margin: '-100px'
    }} variants={titleVariants}>
        {title}
      </motion.h2>
      <div className={`flex ${alignment === 'center' ? 'justify-center' : alignment === 'right' ? 'justify-end' : 'justify-start'} mb-4`}>
        <motion.div className={`h-0.5 ${light ? 'bg-[#c87145]' : 'bg-[#c87145]'}`} initial="hidden" whileInView="visible" viewport={{
        once: true,
        margin: '-100px'
      }} variants={decorationVariants} />
      </div>
      {subtitle && <motion.p className={`${light ? 'text-[#a09283]' : 'text-gray-600'} text-lg max-w-2xl mx-auto`} initial="hidden" whileInView="visible" viewport={{
      once: true,
      margin: '-100px'
    }} variants={subtitleVariants}>
          {subtitle}
        </motion.p>}
    </div>;
};