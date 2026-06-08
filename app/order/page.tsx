'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';

const allImages = [
  '/photos1/1.png','/photos1/2.png','/photos1/3.png','/photos1/4.png',
  '/photos1/5.png','/photos1/6.png','/photos1/7.png','/photos1/8.png',
  '/photos1/9.png','/photos1/10.png','/photos1/11.png','/photos1/12.png',
  '/photos1/13.png','/photos1/14.png','/photos1/15.png','/photos1/16.png',
  '/photos1/17.png',
];

const products = [
  {
    id: 'ocean-blue',
    name: 'Portable Blender',
    color: 'Ocean Blue',
    price: '39.99',
    image: '/photos1/1.png',
    shopifyUrl: 'https://psiv00-rx.myshopify.com/products/portable-blender?variant=44840162721878',
  },
  {
    id: 'rose-pink',
    name: 'Portable Blender',
    color: 'Rose Pink',
    price: '39.99',
    image: '/photos1/2.png',
    shopifyUrl: 'https://psiv00-rx.myshopify.com/products/portable-blender?variant=44840164589654',
  },
  {
    id: 'pearl-white',
    name: 'Portable Blender',
    color: 'Pearl White',
    price: '39.99',
    image: '/photos1/3.png',
    shopifyUrl: 'https://psiv00-rx.myshopify.com/products/portable-blender?variant=44840164622422',
  },
];

export default function OrderPage() {
  const [selectedProduct, setSelectedProduct] = useState(products[0]);
  const [imageIndex, setImageIndex] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<string | null>('reviews');
  const [cartOpen, setCartOpen] = useState(false);

  const images = allImages;
  const totalImages = images.length;

  const prevImage = () => setImageIndex((i) => (i - 1 + totalImages) % totalImages);
  const nextImage = () => setImageIndex((i) => (i + 1) % totalImages);

  const toggleAccordion = (id: string) =>
    setOpenAccordion(openAccordion === id ? null : id);

  const reviews = [
    { name: 'Sarah K.', stars: 5, title: 'Love it for travel!', body: 'Been using it every morning. The magnetic charge is super convenient and it fits right in my bag. Color is even nicer in person.' },
    { name: 'James T.', stars: 4, title: 'Great blender, small size', body: 'Really impressed with the power for something so compact. Easy to clean too.' },
  ];

  return (
    <main
      className="min-h-screen flex items-center justify-center p-4 md:p-8 pt-24"
      style={{ backgroundColor: '#F0E3F0' }}
    >
      <Navbar />
      <div className="w-full max-w-[1200px] bg-white rounded-[40px] shadow-xl overflow-hidden flex h-[90vh] min-h-[800px] relative">
        {/* MAIN CONTENT */}
        <div className="flex-1 overflow-y-auto px-6 py-8 md:px-12 md:py-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left: Images */}
            <div className="space-y-4">
              <div className="relative w-full aspect-[4/5] bg-gray-100 rounded-[24px] overflow-hidden group">
                <motion.img
                  key={imageIndex}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.25 }}
                  src={images[imageIndex]}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={prevImage}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 hover:bg-white shadow flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#5E435E"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={nextImage}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 hover:bg-white shadow flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#5E435E"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {images.map((_, i) => (
                    <button
                      type="button"
                      key={i}
                      aria-label={`Image ${i + 1}`}
                      onClick={() => setImageIndex(i)}
                      className={`h-1.5 rounded-full transition-all ${
                        i === imageIndex
                          ? 'bg-[#5E435E] w-4'
                          : 'bg-[#5E435E]/40 w-1.5'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {images.slice(0, 3).map((src, i) => (
                  <button
                    type="button"
                    key={i}
                    onClick={() => setImageIndex(i)}
                    aria-label={`Thumbnail ${i + 1}`}
                    className={`aspect-[4/3] bg-gray-100 rounded-[16px] overflow-hidden border-2 transition-all ${
                      i === imageIndex ? 'border-[#5E435E]' : 'border-transparent'
                    }`}
                  >
                    <img src={src} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Product Details */}
            <div className="flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Link href="/" className="hover:text-gray-800 transition-colors">
                    Featured
                  </Link>
                  <span>›</span>
                  <span>Juicers</span>
                  <span>›</span>
                  <span className="text-gray-800">Portable</span>
                </div>
                <span className="text-3xl font-bold text-gray-900">
                  ${selectedProduct.price}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-6 tracking-tight">
                {selectedProduct.name}
              </h1>
              <p className="text-sm text-gray-500 leading-relaxed mb-8">
                Compact - Cordless - USB Magnetic Charging. Blend anywhere, anytime with our 380ml Portable Blender. Features 6-blade precision, BPA-free materials, and magnetic auto-shutoff for smart safety.
              </p>

              <div className="flex items-center gap-4 mb-10">
                <span className="text-sm text-gray-600 w-12">Color</span>
                <div className="flex gap-3">
                  {products.map((product) => (
                    <button
                      type="button"
                      key={product.id}
                      aria-label={product.color}
                      onClick={() => setSelectedProduct(product)}
                      className="w-8 h-8 rounded-full border-[3px] transition-all"
                      style={{
                        backgroundColor: product.color === 'Ocean Blue' ? '#4FC3F7' : 
                                        product.color === 'Rose Pink' ? '#F48FB1' : '#E0E0E0',
                        borderColor: selectedProduct.id === product.id ? 'black' : 'transparent',
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex gap-3 mb-10">
                <a
                  href={selectedProduct.shopifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#F4DDF2] text-[#5E435E] rounded-xl py-4 font-medium text-[15px] hover:bg-[#ebd0e9] transition-colors text-center"
                >
                  Buy Now
                </a>
                <button
                  type="button"
                  aria-label="Save"
                  className="w-[56px] bg-[#F4DDF2] text-[#5E435E] rounded-xl flex items-center justify-center hover:bg-[#ebd0e9] transition-colors shrink-0"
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
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>
              </div>

              {/* Accordion sections */}
              <div className="space-y-3">
                <div className="bg-[#FAFAFA] rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleAccordion('details')}
                    className="w-full px-6 py-5 flex justify-between items-center text-sm font-medium text-gray-800"
                  >
                    More details
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className={`transform transition-transform ${
                        openAccordion === 'details' ? 'rotate-180' : ''
                      }`}
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                  <AnimatePresence>
                    {openAccordion === 'details' && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 text-sm text-gray-500 leading-relaxed">
                          Magnetic sensing switch stops blades instantly when the cup detaches.
                          Waterproof body rinses clean in seconds.
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="bg-[#FAFAFA] rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleAccordion('reviews')}
                    className="w-full px-6 py-5 flex justify-between items-center text-sm font-medium text-gray-800"
                  >
                    Ratings and Reviews
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className={`transform transition-transform ${
                        openAccordion === 'reviews' ? 'rotate-180' : ''
                      }`}
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                  <AnimatePresence>
                    {openAccordion === 'reviews' && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 space-y-4">
                          {reviews.map((r, i) => (
                            <div key={i} className="border-b border-gray-100 pb-4 last:border-0">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs font-semibold text-gray-700">{r.name}</span>
                                <span className="text-[#5E435E] text-xs">
                                  {'★'.repeat(r.stars)}
                                  {'☆'.repeat(5 - r.stars)}
                                </span>
                              </div>
                              <p className="text-xs font-medium text-gray-800 mb-1">{r.title}</p>
                              <p className="text-[12px] text-gray-500 leading-relaxed">{r.body}</p>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
