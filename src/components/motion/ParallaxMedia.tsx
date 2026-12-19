import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ParallaxMediaProps {
  src: string;
  alt: string;
  className?: string;
  overlayClassName?: string;
  speed?: number;
  priority?: boolean;
}

/**
 * Scroll-linked depth-of-field parallax image wrapper for editorial & hero sections.
 * Safely preserves absolute positioning when used as a full-bleed hero background.
 */
export const ParallaxMedia: React.FC<ParallaxMediaProps> = ({
  src,
  alt,
  className = '',
  overlayClassName = '',
  speed = 0.18,
  priority = false,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isAbsolute = className.includes('absolute');

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [`-${speed * 28}%`, `${speed * 28}%`]);

  return (
    <div
      ref={ref}
      style={{ position: isAbsolute ? 'absolute' : 'relative' }}
      className={`overflow-hidden ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        style={{ y }}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className="absolute -top-[14%] left-0 h-[128%] w-full object-cover will-change-transform"
      />
      {overlayClassName && <div className={`pointer-events-none absolute inset-0 ${overlayClassName}`} />}
    </div>
  );
};
