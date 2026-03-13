import React from 'react';
import { motion } from 'motion/react';
import { User, Phone, Calendar, LogOut, ShoppingBag, Heart, Settings, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useNavigate, Link } from 'react-router-dom';

export const Profile = () => {
  const { user, setUser, cart, wishlist } = useApp();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="min-h-screen bg-cream pt-32 flex items-center justify-center px-6">
        <div className="text-center space-y-6">
          <div className="w-20 h-20 bg-strawberry/10 rounded-full flex items-center justify-center text-strawberry mx-auto">
            <User size={40} />
          </div>
          <h2 className="text-2xl font-serif font-bold text-chocolate">Profilingizga kiring</h2>
          <p className="text-chocolate/60">Buyurtmalaringizni ko'rish uchun tizimga kirishingiz kerak</p>
          <button 
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            Asosiy sahifaga qaytish
          </button>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  const menuItems = [
    { icon: ShoppingBag, label: 'Buyurtmalarim', count: cart.reduce((acc, item) => acc + item.quantity, 0), path: '/cart' },
    { icon: Heart, label: 'Sevimlilar', count: wishlist.length, path: '/wishlist' },
    { icon: Settings, label: 'Sozlamalar', path: '/settings' },
  ];

  return (
    <div className="min-h-screen bg-cream pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Profile Header */}
          <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-sm border border-chocolate/5 flex flex-col md:flex-row items-center gap-8">
            <div className="relative">
              <div className="w-32 h-32 rounded-[40px] bg-strawberry flex items-center justify-center text-white text-4xl font-serif font-bold overflow-hidden shadow-xl">
                {user.photoURL ? (
                  <img src={user.photoURL} alt="" className="w-full h-full object-cover" />
                ) : (
                  user.firstName[0]
                )}
              </div>
              <Link 
                to="/settings"
                className="absolute -bottom-2 -right-2 w-10 h-10 bg-white rounded-2xl shadow-lg flex items-center justify-center text-strawberry border border-chocolate/5 hover:bg-strawberry hover:text-white transition-all"
              >
                <Settings size={20} />
              </Link>
            </div>

            <div className="flex-1 text-center md:text-left space-y-2">
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-chocolate">
                {user.firstName} {user.lastName}
              </h1>
              <p className="text-chocolate/40 font-medium uppercase tracking-widest text-xs">Mijoz</p>
              
              <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
                <div className="flex items-center gap-2 text-sm text-chocolate/60 bg-cream px-4 py-2 rounded-xl">
                  <Phone size={16} className="text-strawberry" />
                  {user.phone}
                </div>
                <div className="flex items-center gap-2 text-sm text-chocolate/60 bg-cream px-4 py-2 rounded-xl">
                  <Calendar size={16} className="text-strawberry" />
                  {user.birthDate}
                </div>
              </div>
            </div>
          </div>

          {/* Stats & Menu */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {menuItems.map((item, i) => (
              <Link
                key={i}
                to={item.path}
                className="bg-white p-8 rounded-[32px] border border-chocolate/5 hover:shadow-xl transition-all group"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-cream flex items-center justify-center text-strawberry group-hover:scale-110 transition-transform">
                    <item.icon size={24} />
                  </div>
                  {item.count !== undefined && (
                    <span className="bg-strawberry text-white text-[10px] font-bold px-2 py-1 rounded-full">
                      {item.count}
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-serif font-bold text-chocolate mb-1">{item.label}</h3>
                <div className="flex items-center gap-2 text-xs text-chocolate/40 font-bold uppercase tracking-widest">
                  Ko'rish <ChevronRight size={12} />
                </div>
              </Link>
            ))}
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="w-full bg-white border-2 border-chocolate/5 text-chocolate py-6 rounded-[32px] font-bold flex items-center justify-center gap-3 hover:bg-strawberry hover:text-white hover:border-strawberry transition-all group"
          >
            <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
            Tizimdan Chiqish
          </button>
        </motion.div>
      </div>
    </div>
  );
};
