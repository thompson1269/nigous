'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');

  return (
    <footer className="bg-gray-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img
                src="/logo.png"
                alt="Fresh Juice Logo"
                className="w-10 h-10 object-contain drop-shadow-lg"
              />
              <span className="text-lg font-bold bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
                Fresh Juice
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed">
              The future of freshness. Portable blenders designed to make healthy living effortless anywhere you go.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">
              Shop
            </h4>
            <ul className="space-y-3">
              {[
                'Ocean Blue Blender',
                'Rose Pink Blender',
                'Pearl White Blender',
                'Accessories',
                'Gift Cards',
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-white/40 hover:text-white/80 text-sm transition-colors duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">
              Support
            </h4>
            <ul className="space-y-3">
              {['FAQ', 'Shipping Info', 'Returns', 'Track Order', 'Contact Us'].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-white/40 hover:text-white/80 text-sm transition-colors duration-300"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">
              Stay Fresh
            </h4>
            <p className="text-white/40 text-sm mb-4">
              Subscribe for exclusive drops & seasonal flavors.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setEmail('');
              }}
              className="flex gap-2"
            >
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-orange-400/50 transition-colors"
              />
              <button
                id="newsletter-submit"
                type="submit"
                className="px-4 py-2.5 bg-gradient-to-r from-orange-400 to-pink-500 text-black text-sm font-semibold rounded-lg hover:shadow-[0_0_20px_rgba(255,183,77,0.4)] transition-all duration-300 hover:scale-105 active:scale-95 shrink-0"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} Fresh Juice. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Cookies'].map((link) => (
              <a
                key={link}
                href="#"
                className="text-white/30 hover:text-white/60 text-xs transition-colors duration-300"
              >
                {link}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
