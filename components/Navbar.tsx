'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 w-full max-w-2xl px-4`}
    >
      <div className={`rounded-full px-6 py-3 flex items-center justify-between transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-lg'
          : 'bg-white/80 backdrop-blur-md shadow-md'
      }`}>
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <img
            src="/logo.png"
            alt="Fresh Juice Logo"
            className="w-12 h-12 object-contain drop-shadow-lg group-hover:scale-105 transition-transform"
          />
          <span className="text-xl font-bold bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
            Fresh Juice
          </span>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8" />

        {/* CTA */}
        <div className="flex items-center gap-3">
          <a href="#support" className="text-sm text-gray-600 hover:text-gray-900 transition-colors duration-300 tracking-wide">
            Support
          </a>
          <Link
            id="navbar-order-now"
            href="/order"
            className="relative px-6 py-2.5 rounded-full text-sm font-semibold text-black bg-gradient-to-r from-orange-400 to-pink-500 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,183,77,0.5)] hover:scale-105 active:scale-95"
          >
            Order Now
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
