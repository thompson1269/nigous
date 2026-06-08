'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import { fetchShopifyProducts, createShopifyCheckout } from '@/lib/shopify';

const allImages = [
  '/photos1/1.png','/photos1/2.png','/photos1/3.png','/photos1/4.png',
  '/photos1/5.png','/photos1/6.png','/photos1/7.png','/photos1/8.png',
  '/photos1/9.png','/photos1/10.png','/photos1/11.png','/photos1/12.png',
  '/photos1/13.png','/photos1/14.png','/photos1/15.png','/photos1/16.png',
  '/photos1/17.png',
];

interface CartItem {
  id: string;
  name: string;
  variantId: string;
  price: string;
  image: string;
  qty: number;
}

interface ShopifyProduct {
  id: string;
  title: string;
  handle: string;
  description: string;
  priceRange: {
    minVariantPrice: {
      amount: string;
    };
  };
  variants: {
    edges: Array<{
      node: {
        id: string;
        title: string;
        price: {
          amount: string;
        };
        selectedOptions: Array<{
          name: string;
          value: string;
        }>;
      };
    }>;
  };
  images: {
    edges: Array<{
      node: {
        src: string;
        alt: string;
      };
    }>;
  };
}

function OrderPageContent() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<ShopifyProduct | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<string>('');
  const [imageIndex, setImageIndex] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<string | null>('reviews');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [reviews, setReviews] = useState([
    { name: 'Sarah K.', stars: 5, title: 'Love it for travel!', body: 'Been using it every morning. The magnetic charge is super convenient and it fits right in my bag. Color is even nicer in person.' },
    { name: 'James T.', stars: 4, title: 'Great blender, small size', body: 'Really impressed with the power for something so compact. Easy to clean too.' },
  ]);
  const [newReview, setNewReview] = useState({ name: '', stars: 5, title: '', body: '' });

  // Fetch products from Shopify
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const shopifyProducts = await fetchShopifyProducts();
        setProducts(shopifyProducts);
        if (shopifyProducts.length > 0) {
          setSelectedProduct(shopifyProducts[0]);
          setSelectedVariant(shopifyProducts[0].variants.edges[0]?.node.id || '');
        }
      } catch (error) {
        console.error('Failed to load products:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4 md:p-8 pt-24" style={{ backgroundColor: '#F0E3F0' }}>
        <div className="text-center">
          <p className="text-gray-600">Loading products...</p>
        </div>
      </main>
    );
  }

  if (!selectedProduct) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4 md:p-8 pt-24" style={{ backgroundColor: '#F0E3F0' }}>
        <div className="text-center">
          <p className="text-gray-600">No products available</p>
        </div>
      </main>
    );
  }

  const images = selectedProduct.images.edges.map((edge) => edge.node.src) || allImages;
  const totalImages = images.length;
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.qty * parseFloat(i.price), 0);

  const prevImage = () => setImageIndex((i) => (i - 1 + totalImages) % totalImages);
  const nextImage = () => setImageIndex((i) => (i + 1) % totalImages);

  const currentVariant = selectedProduct.variants.edges.find(
    (edge) => edge.node.id === selectedVariant
  )?.node;

  const addToCart = () => {
    if (!currentVariant) return;

    setCart((prev) => {
      const existing = prev.find((i) => i.variantId === selectedVariant);
      if (existing) {
        return prev.map((i) =>
          i.variantId === selectedVariant ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: selectedProduct.handle,
          name: selectedProduct.title,
          variantId: selectedVariant,
          price: currentVariant.price.amount,
          image: images[0],
          qty: 1,
        },
      ];
    });
    setCartOpen(true);
  };

  const updateQty = (variantId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.variantId === variantId ? { ...i, qty: Math.max(0, i.qty + delta) } : i
        )
        .filter((i) => i.qty > 0)
    );
  };

  const removeItem = (variantId: string) =>
    setCart((prev) => prev.filter((i) => i.variantId !== variantId));

  const toggleAccordion = (id: string) =>
    setOpenAccordion(openAccordion === id ? null : id);

  const handleCheckout = async () => {
    if (cart.length === 0) return;

    setIsCheckingOut(true);
    try {
      const lineItems = cart.map((item) => ({
        variantId: item.variantId,
        quantity: item.qty,
      }));

      const checkout = await createShopifyCheckout(lineItems);
      if (checkout?.webUrl) {
        window.location.href = checkout.webUrl;
      } else {
        alert('Failed to create checkout. Please try again.');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('An error occurred during checkout.');
    } finally {
      setIsCheckingOut(false);
    }
  };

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
                  key={`${selectedProduct.id}-${imageIndex}`}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.25 }}
                  src={images[imageIndex]}
                  alt={selectedProduct.title}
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
                {images.map((src, i) => (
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
                  ${currentVariant?.price.amount || '0.00'}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-6 tracking-tight">
                {selectedProduct.title}
              </h1>
              <p className="text-sm text-gray-500 leading-relaxed mb-8">
                {selectedProduct.description}
              </p>

              <div className="flex items-center gap-4 mb-10">
                <span className="text-sm text-gray-600 w-12">Color</span>
                <div className="flex gap-3">
                  {selectedProduct.variants.edges.map((edge) => {
                    const variant = edge.node;
                    const colorOption = variant.selectedOptions.find(
                      (opt) => opt.name.toLowerCase() === 'color'
                    );
                    return (
                      <button
                        type="button"
                        key={variant.id}
                        aria-label={colorOption?.value || 'Color'}
                        onClick={() => setSelectedVariant(variant.id)}
                        className="w-8 h-8 rounded-full border-[3px] transition-all"
                        style={{
                          backgroundColor: colorOption?.value === 'Ocean Blue' ? '#4FC3F7' : 
                                          colorOption?.value === 'Rose Pink' ? '#F48FB1' : '#E0E0E0',
                          borderColor: selectedVariant === variant.id ? 'black' : 'transparent',
                        }}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="flex gap-3 mb-10">
                <button
                  type="button"
                  onClick={addToCart}
                  className="flex-1 bg-[#F4DDF2] text-[#5E435E] rounded-xl py-4 font-medium text-[15px] hover:bg-[#ebd0e9] transition-colors"
                >
                  Add to basket
                </button>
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

        {/* Cart button */}
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          aria-label="Open cart"
          className="absolute bottom-8 right-8 bg-[#F4DDF2] rounded-2xl px-4 py-3 flex items-center gap-3 shadow-lg hover:bg-[#ebd0e9] transition-colors"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5E435E" strokeWidth="2">
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          {cartCount > 0 && (
            <span className="text-xs font-bold text-[#5E435E]">
              {cartCount} item{cartCount > 1 ? 's' : ''}
            </span>
          )}
        </button>

        {/* Cart Drawer */}
        <AnimatePresence>
          {cartOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setCartOpen(false)}
                className="absolute inset-0 bg-black/20 z-40"
              />
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 28, stiffness: 300 }}
                className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-white z-50 flex flex-col shadow-2xl rounded-r-[40px]"
              >
                <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
                  <h2 className="text-lg font-semibold text-gray-900">Your basket</h2>
                  <button
                    type="button"
                    aria-label="Close cart"
                    onClick={() => setCartOpen(false)}
                    className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#111"
                      strokeWidth="2.5"
                    >
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                  {cart.length === 0 ? (
                    <p className="text-gray-400 text-sm text-center mt-12">Your basket is empty.</p>
                  ) : (
                    cart.map((item) => (
                      <div key={item.variantId} className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                          <p className="text-xs text-gray-400 mt-0.5">${item.price} each</p>
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              type="button"
                              onClick={() => updateQty(item.variantId, -1)}
                              className="w-5 h-5 rounded bg-gray-100 flex items-center justify-center text-xs hover:bg-gray-200"
                            >
                              −
                            </button>
                            <span className="text-xs font-medium w-4 text-center">{item.qty}</span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.variantId, 1)}
                              className="w-5 h-5 rounded bg-gray-100 flex items-center justify-center text-xs hover:bg-gray-200"
                            >
                              +
                            </button>
                            <button
                              type="button"
                              onClick={() => removeItem(item.variantId)}
                              className="ml-auto text-xs text-gray-400 hover:text-red-500"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {cart.length > 0 && (
                  <div className="border-t border-gray-100 px-6 py-5 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-semibold text-gray-900">${cartTotal.toFixed(2)}</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCheckout}
                      disabled={isCheckingOut}
                      className="w-full bg-[#5E435E] text-white rounded-xl py-3 font-semibold hover:bg-[#4a3449] transition-colors disabled:opacity-50"
                    >
                      {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
                    </button>
                  </div>
                )}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

export default function OrderPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <OrderPageContent />
    </Suspense>
  );
}
