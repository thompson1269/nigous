'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { products } from '@/data/products';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BlenderModel3D from '@/components/BlenderModel3D';
import ProductBottleScroll from '@/components/ProductBottleScroll';
import ProductTextOverlays from '@/components/ProductTextOverlays';

const featureCards = [
  {
    type: 'text',
    title: 'Blend anywhere,\nanytime.',
    body: 'Compact, cordless, and USB magnetic charging — just toss it in your bag and go. Fresh nutrition whenever you need it.',
    bg: 'bg-white',
  },
  {
    type: 'image',
    src: '/photos1/2.png',
    title: '',
    body: '',
    bg: 'bg-black',
  },
  {
    type: 'image',
    src: '/photos1/4.png',
    title: 'Six-blade precision.',
    body: '304-grade stainless steel blades blend fruits and veggies in under 60 seconds.',
    bg: 'bg-gray-100',
  },
  {
    type: 'text',
    title: 'Talk to your\nblender about\nanything.',
    body: 'USB magnetic charging, 2000mAh battery, 10–12 uses per charge. Zero excuses.',
    bg: 'bg-orange-50',
  },
  {
    type: 'image',
    src: '/photos1/3.png',
    title: 'Pearl White',
    body: 'Minimalist. Powerful. Yours.',
    bg: 'bg-black',
  },
  {
    type: 'image',
    src: '/photos1/5.png',
    title: 'Drop. Blend. Go.',
    body: 'Magnetic auto-shutoff keeps you safe. Every time.',
    bg: 'bg-gray-900',
  },
];

function VideoCard({ src, title, body }: { src: string; title: string; body: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  const toggle = () => {
    if (!videoRef.current) return;
    if (playing) { videoRef.current.pause(); setPlaying(false); }
    else { videoRef.current.play(); setPlaying(true); }
  };

  return (
    <div className="relative flex-shrink-0 w-72 rounded-3xl overflow-hidden bg-black h-[480px]">
      <video ref={videoRef} src={src} loop muted={muted} playsInline className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
      <div className="absolute bottom-16 left-5 right-5">
        <p className="text-white font-bold text-xl leading-snug mb-1">{title}</p>
        <p className="text-white/70 text-sm">{body}</p>
      </div>
      <button type="button" aria-label={muted ? 'Unmute' : 'Mute'} onClick={() => setMuted(m => !m)}
        className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 backdrop-blur flex items-center justify-center">
        {muted
          ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>
          : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
        }
      </button>
      <button type="button" aria-label={playing ? 'Pause' : 'Play'} onClick={toggle}
        className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-lg">
        {playing
          ? <svg width="16" height="16" viewBox="0 0 24 24" fill="#111"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>
          : <svg width="16" height="16" viewBox="0 0 24 24" fill="#111"><polygon points="5,3 19,12 5,21"/></svg>
        }
      </button>
    </div>
  );
}

function CarouselCard({ card }: { card: typeof featureCards[0] }) {
  if (card.type === 'text') {
    return (
      <div className={`flex-shrink-0 w-72 rounded-3xl p-7 snap-start h-[480px] flex flex-col justify-between ${card.bg} shadow-sm`}>
        <div>
          <p className="text-gray-900 font-bold text-2xl leading-snug mb-4 whitespace-pre-line">{card.title}</p>
          <p className="text-gray-500 text-sm leading-relaxed">{card.body}</p>
          <button type="button" className="mt-4 text-blue-600 text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">
            Read more <span>›</span>
          </button>
        </div>
      </div>
    );
  }
  const isDark = card.bg === 'bg-black' || card.bg === 'bg-gray-900';
  return (
    <div className={`flex-shrink-0 w-72 rounded-3xl overflow-hidden snap-start h-[480px] relative ${card.bg}`}>
      <img src={(card as {src:string}).src} alt={card.title} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      <div className="absolute bottom-6 left-5 right-5">
        <p className={`font-bold text-xl mb-1 ${isDark ? 'text-white' : 'text-white'}`}>{card.title}</p>
        <p className="text-white/70 text-sm">{card.body}</p>
      </div>
    </div>
  );
}

function FeatureStrip() {
  const stripRef = useRef<HTMLDivElement>(null);
  const CARD_WIDTH = 288 + 16; // w-72 (288px) + gap-4 (16px)
  const total = featureCards.length;
  // Render 3 copies: [clone][original][clone]
  const looped = [...featureCards, ...featureCards, ...featureCards];

  // Start scrolled to the middle copy
  useEffect(() => {
    const el = stripRef.current;
    if (el) el.scrollLeft = total * CARD_WIDTH;
  }, []);

  const scroll = (dir: 1 | -1) => {
    const el = stripRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * CARD_WIDTH, behavior: 'smooth' });

    // After smooth scroll, silently jump if we've drifted into first or last copy
    setTimeout(() => {
      if (!el) return;
      const min = CARD_WIDTH; // start of first clone
      const max = total * 2 * CARD_WIDTH; // start of last clone
      if (el.scrollLeft < min) {
        el.scrollLeft += total * CARD_WIDTH;
      } else if (el.scrollLeft >= max) {
        el.scrollLeft -= total * CARD_WIDTH;
      }
    }, 350);
  };

  return (
    <section className="relative z-10 py-12">
      {/* Left arrow */}
      <button
        type="button"
        onClick={() => scroll(-1)}
        aria-label="Scroll left"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/90 backdrop-blur shadow-lg flex items-center justify-center hover:scale-110 hover:shadow-xl transition-all duration-200"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      {/* Right arrow */}
      <button
        type="button"
        onClick={() => scroll(1)}
        aria-label="Scroll right"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/90 backdrop-blur shadow-lg flex items-center justify-center hover:scale-110 hover:shadow-xl transition-all duration-200"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      <div
        ref={stripRef}
        className="flex gap-4 overflow-x-auto px-6 pb-4 scrollbar-none"
        style={{ scrollbarWidth: 'none' }}
      >
        {looped.map((card, i) => (
          <CarouselCard key={i} card={card} />
        ))}
      </div>
    </section>
  );
}


export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const product = products[currentIndex];

  // Scroll reset on product change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentIndex]);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  }, []);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  }, []);

  return (
    <main className="relative min-h-screen">
      <Navbar />

      {/* Fixed Left/Right Arrows */}
      <button
        id="nav-arrow-left"
        onClick={goPrev}
        className="fixed left-4 md:left-8 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 hover:scale-110 transition-all duration-300 group"
        aria-label="Previous flavor"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="group-hover:-translate-x-0.5 transition-transform"
        >
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <button
        id="nav-arrow-right"
        onClick={goNext}
        className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 hover:scale-110 transition-all duration-300 group"
        aria-label="Next flavor"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="group-hover:translate-x-0.5 transition-transform"
        >
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      {/* Fixed Bottom Pill Menu */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 bg-black/40 backdrop-blur-xl rounded-full px-2 py-2 border border-white/10">
        {products.map((p, i) => (
          <button
            key={p.id}
            id={`flavor-pill-${p.id}`}
            onClick={() => setCurrentIndex(i)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
              i === currentIndex
                ? 'text-black shadow-lg'
                : 'text-white/60 hover:text-white hover:bg-white/10'
            }`}
            style={
              i === currentIndex
                ? { background: product.gradient }
                : undefined
            }
          >
            {p.name}
          </button>
        ))}
      </div>

      {/* Main Content with AnimatePresence */}
      <AnimatePresence mode="wait">
        <motion.div
          key={product.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >


          {/* Scroll Section: Canvas + Text Overlays */}
          <section className="relative z-10">
            <ProductBottleScroll product={product} />
            <ProductTextOverlays product={product} />
          </section>

          {/* Stats + Features — shaped cards */}
          <section className="relative z-10 py-16 px-6">
            <div className="max-w-5xl mx-auto space-y-4">

              {/* Row 1: 3 stat pills */}
              <div className="grid grid-cols-3 gap-4">
                {product.stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-3xl p-6 flex flex-col items-center justify-center shadow-sm text-center"
                  >
                    <span className="text-4xl md:text-5xl font-bold text-gray-900 leading-none">{stat.val}</span>
                    <span className="text-gray-400 text-xs tracking-widest uppercase mt-2">{stat.label}</span>
                  </motion.div>
                ))}
              </div>

              {/* Row 2: wide card + tall card */}
              <div className="grid grid-cols-3 gap-4">
                {/* Wide feature card */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className="col-span-2 bg-white rounded-3xl p-8 shadow-sm flex items-center gap-6"
                >
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0" style={{ background: `${product.themeColor}22` }}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={product.themeColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2a10 10 0 1 0 10 10"/><path d="M12 6v6l4 2"/><circle cx="18" cy="6" r="3" fill={product.themeColor}/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-900 font-semibold text-lg">USB Magnetic Charging</p>
                    <p className="text-gray-400 text-sm mt-1">3-hour fast charge. 10–12 blends per charge.</p>
                  </div>
                </motion.div>

                {/* Tall square card */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-3xl p-6 shadow-sm flex flex-col items-center justify-center text-center gap-3"
                >
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: `${product.themeColor}22` }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={product.themeColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                  </div>
                  <p className="text-gray-900 font-semibold text-sm">BPA-Free</p>
                  <p className="text-gray-400 text-xs">Food-safe materials</p>
                </motion.div>
              </div>

              {/* Row 3: feature chips row */}
              <div className="grid grid-cols-3 gap-4">
                {product.features.map((feature, i) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-2xl px-5 py-4 shadow-sm flex items-center gap-3"
                  >
                    <div className="w-2 h-2 rounded-full shrink-0" style={{ background: product.themeColor }} />
                    <span className="text-gray-700 text-sm font-medium">{feature}</span>
                  </motion.div>
                ))}
              </div>

            </div>
          </section>

          {/* Rainbow Glow Gallery */}
          <FeatureStrip />

          {/* Fade transition into hero section */}
          <div className="relative z-10 h-24 pointer-events-none" style={{ background: 'linear-gradient(to bottom, transparent, #fff7ed)' }} />

          {/* Google-style blender hero section */}
          <section className="relative z-10 py-20 px-6 overflow-hidden" style={{ background: 'linear-gradient(160deg, #ffffff 0%, #fff7ed 50%, #ffedd5 100%)' }}>
            {/* Soft orange glow blobs */}
            <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-orange-200 opacity-30 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-orange-100 opacity-40 blur-3xl pointer-events-none" />
            <div className="max-w-5xl mx-auto">

              {/* Top text block */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <p className="text-blue-500 text-sm font-semibold tracking-widest uppercase mb-3">Built for your lifestyle</p>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight max-w-lg">
                  Fresh nutrition,<br />wherever you are.
                </h2>
                <p className="text-gray-500 text-base mt-4 max-w-md leading-relaxed">
                  Designed to keep up with you — from morning smoothies to post-workout shakes. Compact enough for any bag, powerful enough for any ingredient.
                </p>
              </motion.div>

              {/* Photo + floating card layout */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Main large photo */}
                <div className="rounded-[32px] overflow-hidden w-full md:w-2/3 h-[420px]">
                  <img src="/photos1/6.png" alt="Blender in use" className="w-full h-full object-cover" />
                </div>

                {/* Floating smaller photo — overlapping bottom-right */}
                <div className="absolute bottom-[-32px] right-0 md:right-[-16px] w-48 md:w-64 h-48 md:h-64 rounded-[28px] overflow-hidden shadow-2xl border-4 border-white">
                  <img src="/photos1/7.png" alt="Blender detail" className="w-full h-full object-cover" />
                </div>
              </motion.div>

              {/* Bottom caption text — Google style */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="mt-20 md:mt-16 grid md:grid-cols-2 gap-10 items-center"
              >
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 leading-snug mb-3">
                    Blend in seconds.<br />Drink straight from the cup.
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Single-serve 380ml cup doubles as your bottle. Toss in fruits, greens, or protein — tilt 45°, press, and go.
                  </p>
                </div>
                <div className="flex flex-col gap-4">
                  {[
                    { color: 'bg-blue-500', label: 'Magnetic auto-shutoff for safety' },
                    { color: 'bg-red-500', label: '6 stainless steel blades' },
                    { color: 'bg-yellow-400', label: '2000mAh — 10–12 blends per charge' },
                    { color: 'bg-green-500', label: 'BPA-free, waterproof, easy rinse' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3">
                      <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${item.color}`} />
                      <span className="text-gray-700 text-sm">{item.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

            </div>
          </section>

          {/* Fade Hero Section */}
          <section className="relative z-10 py-16 px-6 text-center overflow-hidden">
            <div className="max-w-2xl mx-auto">
              {/* Image with fade-to-background effect */}
              <div className="relative w-full max-w-sm mx-auto mb-8">
                <img
                  src="/photos1/1.png"
                  alt="Blender close up"
                  className="w-full object-cover"
                  style={{ maskImage: 'linear-gradient(to bottom, black 40%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 40%, transparent 100%)' }}
                />
              </div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-snug">
                  Powerful in every blend.
                </h2>
                <p className="text-gray-500 text-base md:text-lg leading-relaxed max-w-md mx-auto">
                  A compact, cordless blender that fits in your bag and delivers fresh nutrition wherever you are — gym, office, or trail.
                </p>
              </motion.div>
            </div>
          </section>

          <BlenderModel3D />

          {/* Product Buy Card — order page style */}
          <section className="relative z-10 py-16 px-6" style={{ backgroundColor: '#F0E3F0' }}>
            <div className="max-w-lg mx-auto bg-white rounded-[32px] shadow-xl overflow-hidden p-6">

              {/* Image carousel */}
              <div className="relative w-full aspect-[4/3] bg-gray-100 rounded-[20px] overflow-hidden mb-4 group">
                <img
                  src={`/photos1/${['4','2','3'][currentIndex % 3]}.png`}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {/* Dots */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {[0,1,2].map((i) => (
                    <div key={i} className={`h-1.5 rounded-full transition-all ${i === currentIndex % 3 ? 'bg-[#5E435E] w-4' : 'bg-[#5E435E]/30 w-1.5'}`} />
                  ))}
                </div>
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-3 gap-2 mb-6">
                {['/photos1/4.png', '/photos1/2.png', '/photos1/3.png'].map((src, i) => (
                  <div key={i} className={`aspect-[4/3] rounded-[12px] overflow-hidden border-2 ${i === currentIndex % 3 ? 'border-[#5E435E]' : 'border-transparent'}`}>
                    <img src={src} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>

              {/* Breadcrumbs + price */}
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-1.5 text-xs text-gray-400">
                  <span>Featured</span><span>›</span><span>Juicers</span><span>›</span><span className="text-gray-700">Portable</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-gray-900">{product.buyNowSection.price}</span>
                  <span className="text-xs text-gray-400 line-through">$50.00</span>
                  <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-xs font-bold">20% off</span>
                </div>
              </div>

              {/* Title */}
              <h2 className="text-3xl font-light text-gray-900 tracking-tight mb-3">{product.name} Blender</h2>
              <p className="text-sm text-gray-500 leading-relaxed mb-6">
                A premium portable blender that turns fruits and veggies into a smooth drink in under 1 minute.
              </p>

              {/* Size */}
              <div className="flex items-center gap-4 mb-5">
                <span className="text-sm text-gray-500 w-10">Size</span>
                <span className="px-4 py-1.5 rounded-full text-sm font-medium bg-[#F4DDF2] text-[#5E435E]">380ml</span>
              </div>

              {/* Color */}
              <div className="flex items-center gap-4 mb-8">
                <span className="text-sm text-gray-500 w-10">Color</span>
                <div className="flex gap-3">
                  {products.map((p, i) => (
                    <button
                      type="button"
                      key={p.id}
                      aria-label={p.name}
                      onClick={() => setCurrentIndex(i)}
                      className="w-8 h-8 rounded-full border-[3px] transition-all"
                      style={{ backgroundColor: p.themeColor, borderColor: currentIndex === i ? '#111' : 'transparent' }}
                    />
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <Link
                  href={`/order?product=${product.id}`}
                  className="flex-1 bg-blue-500 text-white rounded-xl py-4 font-medium text-[15px] hover:bg-blue-600 transition-colors text-center"
                >
                  Add to shopping basket
                </Link>
                <button type="button" aria-label="Save" className="w-[56px] bg-[#F4DDF2] text-[#5E435E] rounded-xl flex items-center justify-center hover:bg-[#ebd0e9] transition-colors shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>
              </div>

            </div>
          </section>
          <Footer />
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
