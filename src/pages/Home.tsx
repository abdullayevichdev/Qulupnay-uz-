import React from 'react';
import { Hero } from '../components/Hero';
import { ProductCard } from '../components/ProductCard';
import { CustomCakeBuilder } from '../components/CustomCakeBuilder';
import { motion } from 'motion/react';
import { ArrowRight, Truck, ShieldCheck, Clock, Star } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Product } from '../types';
import { MOCK_PRODUCTS } from '../data/products';

export const Home = () => {
  const navigate = useNavigate();
  return (
    <main>
      <Hero />

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: Truck, title: 'Tezkor Yetkazib Berish', desc: 'Namangan bo\'ylab 2 soat ichida' },
            { icon: ShieldCheck, title: 'Sifat Kafolati', desc: 'Faqat tabiiy va yangi mahsulotlar' },
            { icon: Clock, title: '24/7 Buyurtma', desc: 'Istalgan vaqtda onlayn buyurtma bering' },
          ].map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center space-y-4"
            >
              <div className="w-16 h-16 rounded-2xl bg-cream flex items-center justify-center text-strawberry">
                <f.icon size={32} />
              </div>
              <h3 className="text-xl font-serif font-bold">{f.title}</h3>
              <p className="text-chocolate/60 text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-strawberry font-bold text-xs uppercase tracking-[0.3em] mb-4 block">Kategoriyalar</span>
              <h2 className="text-4xl md:text-5xl font-serif">Har Bir Lahza Uchun</h2>
            </div>
            <Link to="/shop" className="hidden md:flex items-center gap-2 text-strawberry font-bold text-sm hover:gap-4 transition-all">
              Barchasini Ko'rish <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Tug\'ilgan Kun', img: 'https://images.unsplash.com/photo-1535141192574-5d4897c12636?q=80&w=800&auto=format&fit=crop', span: 'col-span-1', category: 'Birthday Cakes' },
              { name: 'To\'y Tortlari', img: 'https://images.pexels.com/photos/1702373/pexels-photo-1702373.jpeg?auto=compress&cs=tinysrgb&w=800', span: 'md:col-span-2', category: 'Wedding Cakes' },
              { name: 'Kapkeklar', img: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?q=80&w=800&auto=format&fit=crop', span: 'col-span-1', category: 'Cupcakes' },
              { name: 'Shirinliklar', img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=800&auto=format&fit=crop', span: 'col-span-1', category: 'Desserts' },
              { name: 'Bolalar Uchun', img: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?q=80&w=800&auto=format&fit=crop', span: 'col-span-1', category: 'Kids Cakes' },
            ].map((cat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileTap={{ scale: 0.98 }}
                viewport={{ once: true }}
                className={`relative h-80 rounded-3xl overflow-hidden group cursor-pointer ${cat.span}`}
                onClick={() => navigate(`/shop?category=${cat.category}`)}
              >
                <img src={cat.img} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-white text-3xl font-serif font-bold">{cat.name}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif mb-4">Eng Ko'p Sotilganlar</h2>
            <p className="text-chocolate/60 max-w-xl mx-auto">Mijozlarimiz tomonidan eng yuqori baholangan va sevilgan tortlarimiz.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_PRODUCTS.slice(0, 3).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-cream overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif mb-4">Mijozlarimiz Fikri</h2>
          </div>
          
          <div className="flex gap-8 overflow-x-auto pb-8 snap-x no-scrollbar">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="min-w-[350px] bg-white p-8 rounded-3xl shadow-sm snap-center">
                <div className="flex gap-1 text-gold mb-4">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} size={16} fill="currentColor" />)}
                </div>
                <p className="text-chocolate/80 italic mb-6 leading-relaxed">
                  "Tort juda mazali va chiroyli chiqdi! Namanganda bunday sifatli va premium tortlarni topish qiyin edi. Rahmat!"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-soft-pink" />
                  <div>
                    <div className="font-bold text-sm">Malika Ahmedova</div>
                    <div className="text-xs text-chocolate/40">Namangan shahar</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
