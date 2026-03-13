import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Trash2, ArrowRight, Truck, ShieldCheck, CreditCard } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';

export const Cart = () => {
  const { cart, removeFromCart, clearCart } = useApp();

  const [paymentMethod, setPaymentMethod] = useState('Click');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: ''
  });

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const delivery = subtotal > 500000 ? 0 : 25000;
  const total = subtotal + delivery;

  const formatPhoneNumber = (value: string) => {
    // Remove all non-digit characters except +
    const digits = value.replace(/[^\d+]/g, '');
    
    // If it starts with +998
    if (digits.startsWith('+998')) {
      const part1 = digits.slice(0, 4); // +998
      const part2 = digits.slice(4, 6); // 90
      const part3 = digits.slice(6, 9); // 123
      const part4 = digits.slice(9, 11); // 45
      const part5 = digits.slice(11, 13); // 67
      
      let formatted = part1;
      if (part2) formatted += ' ' + part2;
      if (part3) formatted += ' ' + part3;
      if (part4) formatted += ' ' + part4;
      if (part5) formatted += ' ' + part5;
      return formatted;
    }
    
    return digits;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    if (name === 'phone') {
      const formatted = formatPhoneNumber(value);
      // Limit length to +998 90 123 45 67 (17 chars)
      if (formatted.length <= 17) {
        setFormData(prev => ({ ...prev, [name]: formatted }));
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleCheckout = () => {
    if (!formData.name || !formData.phone || !formData.address) {
      alert('Iltimos, barcha ma\'lumotlarni kiriting!');
      return;
    }
    alert(`Buyurtmangiz qabul qilindi! Tez orada operatorimiz bog'lanadi. Jami: ${total.toLocaleString()} so'm`);
    clearCart();
  };

  if (cart.length === 0) {
// ... existing empty cart code ...
    return (
      <div className="min-h-screen bg-cream pt-48 pb-24 flex flex-col items-center justify-center px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-8"
        >
          <div className="text-9xl">🧁</div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold">Savatingiz bo'sh</h1>
          <p className="text-chocolate/60 max-w-md mx-auto">
            Hali hech narsa tanlamadingiz. Katalogimizga o'ting va o'zingizga yoqqan shirinlikni tanlang.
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
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-12">Sizning Savatingiz</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item) => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                className="bg-white p-6 rounded-[32px] shadow-sm border border-chocolate/5 flex flex-col sm:flex-row items-center gap-8"
              >
                <div className="w-32 h-32 rounded-2xl overflow-hidden shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
                    <h3 className="text-xl font-serif font-bold">{item.name}</h3>
                    <span className="text-lg font-bold text-strawberry">{(item.price * item.quantity).toLocaleString()} so'm</span>
                  </div>
                  <p className="text-sm text-chocolate/40 mb-4">
                    {item.isCustom ? 'Maxsus buyurtma' : 'Tayyor mahsulot'} • {item.quantity} ta
                  </p>
                  <div className="flex items-center justify-center sm:justify-start gap-4">
                    <motion.button 
                      whileTap={{ scale: 0.9 }}
                      onClick={() => removeFromCart(item.id)}
                      className="text-xs font-bold uppercase tracking-widest text-strawberry hover:text-strawberry/60 transition-colors flex items-center gap-2"
                    >
                      <Trash2 size={14} />
                      O'chirish
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
            
            <motion.button 
              whileTap={{ scale: 0.95 }}
              onClick={clearCart}
              className="text-xs font-bold uppercase tracking-widest text-chocolate/40 hover:text-strawberry transition-colors"
            >
              Savatni Tozalash
            </motion.button>
          </div>

          {/* Summary */}
          <div className="bg-white p-8 rounded-[40px] shadow-xl border border-chocolate/5 space-y-8 sticky top-32">
            <h3 className="text-2xl font-serif font-bold">Buyurtma Tafsiloti</h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] text-chocolate/40 uppercase font-bold tracking-widest">Ismingiz</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Ismingizni kiriting"
                  className="w-full bg-cream rounded-xl p-3 text-sm border-none focus:ring-2 focus:ring-strawberry"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] text-chocolate/40 uppercase font-bold tracking-widest">Telefon raqamingiz</label>
                <input 
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+998 90 123 45 67"
                  className="w-full bg-cream rounded-xl p-3 text-sm border-none focus:ring-2 focus:ring-strawberry"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] text-chocolate/40 uppercase font-bold tracking-widest">Manzil</label>
                <textarea 
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Yetkazib berish manzili"
                  className="w-full bg-cream rounded-xl p-3 text-sm border-none focus:ring-2 focus:ring-strawberry h-20 resize-none"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-chocolate/60">Mahsulotlar</span>
                <span className="font-bold">{subtotal.toLocaleString()} so'm</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-chocolate/60">Yetkazib berish</span>
                <span className="font-bold">{delivery === 0 ? 'Bepul' : `${delivery.toLocaleString()} so'm`}</span>
              </div>
              <div className="pt-4 border-t border-chocolate/5 flex justify-between items-center">
                <span className="text-lg font-serif font-bold">Jami</span>
                <span className="text-2xl font-serif font-bold text-strawberry">{total.toLocaleString()} so'm</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="text-[10px] text-chocolate/40 uppercase font-bold tracking-widest mb-4">To'lov Usuli</div>
              <div className="grid grid-cols-2 gap-3">
                {['Click', 'Payme', 'Uzum', 'Naqd'].map(p => (
                  <motion.button 
                    whileTap={{ scale: 0.95 }}
                    key={p} 
                    onClick={() => setPaymentMethod(p)}
                    className={`p-3 rounded-xl border text-xs font-bold transition-all ${paymentMethod === p ? 'border-strawberry bg-strawberry text-white shadow-lg shadow-strawberry/20' : 'border-chocolate/5 bg-white text-chocolate hover:border-strawberry hover:text-strawberry'}`}
                  >
                    {p}
                  </motion.button>
                ))}
              </div>
            </div>

            <motion.button 
              whileTap={{ scale: 0.95 }}
              onClick={handleCheckout}
              className="w-full btn-primary py-4 flex items-center justify-center gap-3 !rounded-full"
            >
              <CreditCard size={20} />
              To'lovga O'tish
            </motion.button>

            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-3 text-[10px] text-chocolate/60 font-medium">
                <Truck size={14} className="text-strawberry" />
                Namangan bo'ylab yetkazib berish
              </div>
              <div className="flex items-center gap-3 text-[10px] text-chocolate/60 font-medium">
                <ShieldCheck size={14} className="text-strawberry" />
                Xavfsiz to'lov kafolati
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
