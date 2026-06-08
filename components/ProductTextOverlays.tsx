'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Product } from '@/data/products';

interface Props {
  product: Product;
}

interface SectionOverlayProps {
  title: string;
  subtitle: string;
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'];
  entryPoint: number;
  exitPoint: number;
  themeColor: string;
}

function SectionOverlay({
  title,
  subtitle,
  scrollYProgress,
  entryPoint,
  exitPoint,
  themeColor,
}: SectionOverlayProps) {
  const fadeIn = Math.max(0, entryPoint - 0.05);
  const fadeOut = Math.min(1, exitPoint);
  const fadeOutStart = Math.max(fadeIn + 0.02, exitPoint - 0.04);

  const opacity = useTransform(
    scrollYProgress,
    [0, fadeIn, entryPoint, fadeOutStart, fadeOut],
    [0, 0, 1, 1, 0]
  );

  const y = useTransform(
    scrollYProgress,
    [0, fadeIn, entryPoint, fadeOutStart, fadeOut],
    [60, 60, 0, 0, -60]
  );

  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none z-10"
    >
      <h2
        className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight mb-4"
        style={{ color: 'white', textShadow: `0 0 80px ${themeColor}40` }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="text-xl md:text-2xl lg:text-3xl text-white font-medium max-w-2xl leading-relaxed mt-2">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

export default function ProductTextOverlays({ product }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const sections = [
    { ...product.section1, entry: 0.05, exit: 0.18 },
    { ...product.section2, entry: 0.25, exit: 0.43 },
    { ...product.section3, entry: 0.5, exit: 0.68 },
    { ...product.section4, entry: 0.75, exit: 0.95 },
  ];

  return (
    <div ref={containerRef} className="h-[500vh] absolute inset-0 z-10 pointer-events-none">
      <div className="sticky top-0 h-screen w-full">
        {sections.map((section, i) => (
          <SectionOverlay
            key={i}
            title={section.title}
            subtitle={section.subtitle}
            scrollYProgress={scrollYProgress}
            entryPoint={section.entry}
            exitPoint={section.exit}
            themeColor={product.themeColor}
          />
        ))}
      </div>
    </div>
  );
}
