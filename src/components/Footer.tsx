import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Facebook, Send, MapPin, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-chocolate text-cream pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-strawberry rounded-xl flex items-center justify-center text-white font-serif text-2xl font-bold">Q</div>
              <span className="text-2xl font-serif font-bold tracking-tight">qulupnay.uz</span>
            </Link>
            <p className="text-cream/60 text-sm leading-relaxed max-w-xs">
              Namangan shahridagi eng premium shirinliklar do'koni. Biz har bir tortni san'at asari kabi tayyorlaymiz.
            </p>
            <div className="flex gap-4">
              <motion.a whileTap={{ scale: 0.9 }} href="https://instagram.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-strawberry hover:border-strawberry transition-all duration-300">
                <Instagram size={18} />
              </motion.a>
              <motion.a whileTap={{ scale: 0.9 }} href="https://facebook.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-strawberry hover:border-strawberry transition-all duration-300">
                <Facebook size={18} />
              </motion.a>
              <motion.a whileTap={{ scale: 0.9 }} href="https://t.me" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-strawberry hover:border-strawberry transition-all duration-300">
                <Send size={18} />
              </motion.a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-8">Kategoriyalar</h4>
            <ul className="space-y-4 text-sm text-cream/60">
              <li><Link to="/shop?category=Birthday Cakes" className="hover:text-strawberry transition-colors">Tug'ilgan kun tortlari</Link></li>
              <li><Link to="/shop?category=Wedding Cakes" className="hover:text-strawberry transition-colors">To'y tortlari</Link></li>
              <li><Link to="/shop?category=Kids Cakes" className="hover:text-strawberry transition-colors">Bolalar uchun</Link></li>
              <li><Link to="/shop?category=Cupcakes" className="hover:text-strawberry transition-colors">Kapkeklar</Link></li>
              <li><Link to="/shop?category=Desserts" className="hover:text-strawberry transition-colors">Shirinliklar</Link></li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-8">Ma'lumotlar</h4>
            <ul className="space-y-4 text-sm text-cream/60">
              <li><Link to="/about" className="hover:text-strawberry transition-colors">Biz haqimizda</Link></li>
              <li><Link to="/delivery" className="hover:text-strawberry transition-colors">Yetkazib berish</Link></li>
              <li><Link to="/faq" className="hover:text-strawberry transition-colors">Ko'p so'raladigan savollar</Link></li>
              <li><Link to="/terms" className="hover:text-strawberry transition-colors">Foydalanish shartlari</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-8">Bog'lanish</h4>
            <ul className="space-y-6 text-sm text-cream/60">
              <li className="flex items-start gap-4">
                <MapPin size={20} className="text-strawberry shrink-0" />
                <span>Namangan shahar, Islom Karimov ko'chasi, 12-uy</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone size={20} className="text-strawberry shrink-0" />
                <span>+998 90 123 45 67</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail size={20} className="text-strawberry shrink-0" />
                <span>info@qulupnay.uz</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-cream/40 font-medium uppercase tracking-widest">
          <p>© 2024 qulupnay.uz. Barcha huquqlar himoyalangan.</p>
          <div className="flex gap-8">
            <span>Namangan bo'ylab yetkazib berish</span>
            <Link to="/admin" className="hover:text-strawberry transition-colors opacity-0 hover:opacity-100">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
