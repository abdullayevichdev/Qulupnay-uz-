import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

const HERO_IMAGE = 'https://im.pluckk.in/unsafe/1920x0/uploads/30300-2.png';

export const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 bg-cream">
        <div className="absolute inset-0 bg-black/30 z-10" />
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url('${HERO_IMAGE}')` }}
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-semibold tracking-[0.2em] uppercase mb-6">
            Namangan'ning Eng Shirin Tanlovi
          </span>
          <h1 className="text-5xl md:text-8xl font-serif text-white leading-[1.1] mb-8">
            Shirinliklar
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            Har bir tortimizda mehr va yuqori sifatli mahsulotlar mujassam. 
            Sizning bayramingiz uchun maxsus tayyorlangan san'at asarlari.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.div whileTap={{ scale: 0.95 }}>
              <Link to="/shop" className="btn-primary flex items-center gap-2 group">
                Hoziroq Buyurtma Berish
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            <motion.div whileTap={{ scale: 0.95 }}>
              <Link to="/custom" className="btn-premium bg-white/10 backdrop-blur-md border border-white/30 text-white hover:bg-white hover:text-chocolate transition-all flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-strawberry flex items-center justify-center">
                  <Play size={14} fill="white" />
                </div>
                O'z Tortingni Yarat
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>

    </section>
  );
};
