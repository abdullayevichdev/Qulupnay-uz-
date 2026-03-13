import React from 'react';
import { motion } from 'motion/react';
import { Heart, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { MOCK_PRODUCTS } from '../data/products';

export const Wishlist = () => {
  const { wishlist } = useApp();
  
  const favoritedProducts = MOCK_PRODUCTS.filter(p => wishlist.includes(p.id));

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-cream pt-48 pb-24 flex flex-col items-center justify-center px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-8"
        >
          <div className="text-9xl">💖</div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold">Sevimlilar ro'yhati bo'sh</h1>
          <p className="text-chocolate/60 max-w-md mx-auto">
            Sizga yoqqan shirinliklarni keyinroq topish uchun ularni sevimlilar ro'yhatiga qo'shing.
          </p>
          <motion.div whileTap={{ scale: 0.95 }}>
            <Link to="/shop" className="btn-primary inline-flex items-center gap-2">
              Xaridni Boshlash
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 bg-strawberry/10 rounded-2xl flex items-center justify-center text-strawberry">
            <Heart size={24} fill="currentColor" />
          </div>
          <div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold">Sevimlilar</h1>
            <p className="text-chocolate/60">Siz tanlagan eng sara shirinliklar.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {favoritedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};
