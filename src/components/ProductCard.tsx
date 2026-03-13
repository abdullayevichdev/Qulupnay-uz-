import React from 'react';
import { motion } from 'motion/react';
import { Eye, Heart, ShoppingBag, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useApp } from '../context/AppContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, wishlist } = useApp();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="card-luxury group"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.src = 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop';
          }}
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-20">
          <span className="bg-white/90 backdrop-blur-sm text-chocolate text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider shadow-sm">
            {product.category}
          </span>
          {product.stock < 5 && (
            <span className="bg-strawberry text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider shadow-sm">
              Kam qoldi
            </span>
          )}
        </div>

        {/* Quick Actions (Always visible for mobile) */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
          <motion.button 
            whileTap={{ scale: 0.85 }}
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product.id);
            }}
            className={`p-2 rounded-full shadow-lg transition-colors ${isWishlisted ? 'bg-strawberry text-white' : 'bg-white text-chocolate hover:bg-strawberry hover:text-white'}`}
          >
            <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
          </motion.button>
        </div>
      </div>

      <div className="p-5 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <Link to={`/product/${product.id}`} className="hover:text-strawberry transition-colors">
            <h3 className="text-lg font-serif font-bold leading-tight line-clamp-1">{product.name}</h3>
          </Link>
          <div className="flex items-center gap-1 text-gold shrink-0">
            <Star size={14} fill="currentColor" />
            <span className="text-xs font-bold">{product.rating}</span>
          </div>
        </div>
        
        <p className="text-chocolate/60 text-xs mb-5 line-clamp-1 font-light">
          {product.flavor} • {product.weight} kg
        </p>

        <div className="flex items-center justify-between gap-3 pt-2 border-t border-chocolate/5">
          <div className="flex flex-col">
            <span className="text-[10px] text-chocolate/40 uppercase font-bold tracking-wider">Narxi</span>
            <span className="text-lg font-serif font-bold text-strawberry whitespace-nowrap">
              {product.price.toLocaleString()} <span className="text-[10px] uppercase">so'm</span>
            </span>
          </div>
          
          <div className="flex gap-2">
            <motion.div whileTap={{ scale: 0.9 }}>
              <Link 
                to={`/product/${product.id}`}
                className="bg-cream text-chocolate p-2.5 rounded-xl hover:bg-soft-pink transition-all duration-300 shadow-sm active:scale-95 group/view block"
                title="Ko'rish"
              >
                <Eye size={20} className="group-hover/view:scale-110 transition-transform" />
              </Link>
            </motion.div>
            <motion.button 
              whileTap={{ scale: 0.9 }}
              onClick={() => addToCart({ ...product, quantity: 1 })}
              className="bg-chocolate text-white p-2.5 rounded-xl hover:bg-strawberry transition-all duration-300 shadow-md active:scale-95 group/btn"
              title="Savatga qo'shish"
            >
              <ShoppingBag size={20} className="group-hover/btn:scale-110 transition-transform" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
