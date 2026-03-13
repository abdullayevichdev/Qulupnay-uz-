import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, SlidersHorizontal, X } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { MOCK_PRODUCTS } from '../data/products';

export const Shop = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialCategory = queryParams.get('category') || 'All';

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(initialCategory);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [priceRange, setPriceRange] = useState(1000000);

  useEffect(() => {
    const cat = queryParams.get('category');
    if (cat) setCategory(cat);
  }, [location.search]);

  const categories = ['All', 'Birthday Cakes', 'Wedding Cakes', 'Kids Cakes', 'Cupcakes', 'Desserts'];

  const filteredProducts = MOCK_PRODUCTS.filter(p => 
    (category === 'All' || p.category === category) &&
    (p.name.toLowerCase().includes(search.toLowerCase())) &&
    (p.price <= priceRange)
  );

  return (
    <div className="min-h-screen bg-cream pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif mb-2">Katalog</h1>
            <p className="text-chocolate/60">Siz uchun eng sara shirinliklarimiz to'plami.</p>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-chocolate/40" size={18} />
              <input 
                type="text" 
                placeholder="Qidirish..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white rounded-2xl border-none focus:ring-2 focus:ring-strawberry shadow-sm"
              />
            </div>
            <motion.button 
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsFilterOpen(true)}
              className="p-3 bg-white rounded-2xl text-strawberry shadow-sm hover:bg-strawberry hover:text-white transition-all duration-300"
            >
              <SlidersHorizontal size={20} />
            </motion.button>
          </div>
        </div>

        {/* Filter Modal */}
        {isFilterOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-[40px] p-8 w-full max-w-md shadow-2xl"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-serif font-bold">Filtrlar</h3>
                <button onClick={() => setIsFilterOpen(false)} className="p-2 text-chocolate/40 hover:text-strawberry">
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-8">
                <div className="space-y-4">
                  <label className="text-xs font-bold uppercase tracking-widest text-chocolate/40">Narx (maksimal)</label>
                  <input 
                    type="range" 
                    min="10000" 
                    max="1000000" 
                    step="10000"
                    value={priceRange}
                    onChange={(e) => setPriceRange(parseInt(e.target.value))}
                    className="w-full accent-strawberry"
                  />
                  <div className="text-lg font-serif font-bold text-strawberry">{priceRange.toLocaleString()} so'm</div>
                </div>

                <motion.button 
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsFilterOpen(false)}
                  className="w-full btn-primary py-4 !rounded-full"
                >
                  Natijalarni Ko'rish
                </motion.button>
              </div>
            </motion.div>
          </div>
        )}

        {/* Categories Bar */}
        <div className="flex gap-4 overflow-x-auto pb-8 no-scrollbar mb-8">
          {categories.map((cat) => (
            <motion.button
              whileTap={{ scale: 0.95 }}
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${category === cat ? 'bg-strawberry text-white shadow-lg shadow-strawberry/20' : 'bg-white text-chocolate/60 hover:bg-strawberry/10'}`}
            >
              {cat === 'All' ? 'Barchasi' : cat}
            </motion.button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">🧁</div>
            <h3 className="text-2xl font-serif mb-2">Hech narsa topilmadi</h3>
            <p className="text-chocolate/60">Boshqa qidiruv so'zini sinab ko'ring.</p>
          </div>
        )}
      </div>
    </div>
  );
};
