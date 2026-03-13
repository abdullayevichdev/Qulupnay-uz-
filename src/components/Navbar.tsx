import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Heart, User, Menu, X, Search, MapPin, LogIn, Instagram, Facebook, Send, Star, ChevronRight, Settings } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { MOCK_PRODUCTS } from '../data/products';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { cart, wishlist, user, setUser } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  const filteredProducts = MOCK_PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 5);

  const handleLogout = () => {
    setUser(null);
    navigate('/auth');
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Asosiy', path: '/' },
    { name: 'Katalog', path: '/shop' },
    { name: 'Maxsus Buyurtma', path: '/custom' },
    { name: 'Biz Haqimizda', path: '/about' },
  ];

  const getTextColor = () => {
    if (isScrolled) return 'text-chocolate';
    if (isHomePage) return 'text-white';
    return 'text-chocolate';
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'glass py-3 shadow-lg' : isHomePage ? 'bg-transparent py-6' : 'bg-cream/80 backdrop-blur-md py-4 border-b border-chocolate/5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-strawberry rounded-xl flex items-center justify-center text-white font-serif text-2xl font-bold group-hover:rotate-12 transition-transform duration-300">Q</div>
          <span className={`text-2xl font-serif font-bold tracking-tight transition-colors duration-300 ${getTextColor()}`}>qulupnay.uz</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path}
              className={`text-sm font-medium tracking-wide hover:text-strawberry transition-colors duration-300 ${getTextColor()} ${location.pathname === link.path ? 'text-strawberry underline underline-offset-8' : ''}`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-5">
          <div className={`hidden lg:flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-full border transition-all duration-300 ${isScrolled || !isHomePage ? 'border-chocolate/10 text-chocolate/60' : 'border-white/20 text-white/70'}`}>
            <MapPin size={14} className="text-strawberry" />
            Namangan
          </div>
          
          {isHomePage && (
            <motion.button 
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsSearchOpen(true)}
              className={`p-2 rounded-full hover:bg-strawberry/10 transition-colors duration-300 ${getTextColor()}`}
            >
              <Search size={20} />
            </motion.button>
          )}
          
          <motion.div whileTap={{ scale: 0.9 }}>
            <Link to="/wishlist" className={`p-2 rounded-full hover:bg-strawberry/10 transition-colors duration-300 relative block ${getTextColor()}`}>
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-strawberry text-white text-[10px] flex items-center justify-center rounded-full border-2 border-cream">{wishlist.length}</span>
              )}
            </Link>
          </motion.div>

          <motion.div whileTap={{ scale: 0.9 }}>
            <Link to="/cart" className={`p-2 rounded-full hover:bg-strawberry/10 transition-colors duration-300 relative block ${getTextColor()}`}>
              <ShoppingBag size={20} />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-strawberry text-white text-[10px] flex items-center justify-center rounded-full border-2 border-cream">{cart.reduce((acc, item) => acc + item.quantity, 0)}</span>
              )}
            </Link>
          </motion.div>

          {user && (
            <div className="flex items-center gap-4">
              <Link
                to="/profile"
                className={`flex items-center gap-2 p-1 pr-4 rounded-full hover:bg-strawberry/10 transition-colors duration-300 ${getTextColor()}`}
              >
                <div className="w-8 h-8 rounded-full bg-strawberry flex items-center justify-center text-white font-bold text-xs overflow-hidden">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    user.firstName[0]
                  )}
                </div>
                <span className="text-xs font-bold hidden lg:block uppercase tracking-widest">{user.firstName}</span>
              </Link>
              <Link
                to="/admin"
                className={`p-2 rounded-full hover:bg-strawberry/10 transition-colors duration-300 ${getTextColor()}`}
                title="Admin Panel"
              >
                <Settings size={20} />
              </Link>
              <button
                onClick={handleLogout}
                className={`p-2 rounded-full hover:bg-strawberry/10 transition-colors duration-300 ${getTextColor()}`}
                title="Chiqish"
              >
                <LogIn size={20} className="rotate-180" />
              </button>
            </div>
          )}

          <motion.button 
            whileTap={{ scale: 0.9 }}
            className="md:hidden p-2 text-strawberry"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-cream flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="text-2xl font-serif font-bold text-strawberry">Menu</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-chocolate">
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col gap-8">
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-3xl font-serif font-medium text-chocolate hover:text-strawberry transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="mt-auto pt-8 border-t border-chocolate/10">
              <p className="text-sm text-chocolate/60 mb-4">Namangan bo'ylab yetkazib berish</p>
              <div className="flex gap-4">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-strawberry/10 flex items-center justify-center text-strawberry">
                  <Instagram size={20} />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-strawberry/10 flex items-center justify-center text-strawberry">
                  <Facebook size={20} />
                </a>
                <a href="https://t.me" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-strawberry/10 flex items-center justify-center text-strawberry">
                  <Send size={20} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-chocolate/40 backdrop-blur-2xl flex flex-col"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-chocolate/60 to-transparent pointer-events-none" />
            
            <div className="max-w-5xl mx-auto w-full px-6 pt-24 relative z-10">
              <div className="flex justify-between items-center mb-16">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-12 h-12 bg-strawberry rounded-2xl flex items-center justify-center text-white shadow-lg shadow-strawberry/20">
                    <Search size={24} />
                  </div>
                  <div>
                    <h2 className="text-3xl font-serif font-bold text-white">Qidiruv</h2>
                    <p className="text-white/40 text-sm font-medium uppercase tracking-widest">Sizning sevimli shirinliklaringiz</p>
                  </div>
                </motion.div>
                <button 
                  onClick={() => setIsSearchOpen(false)} 
                  className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-strawberry hover:rotate-90 transition-all duration-500 group"
                >
                  <X size={28} className="group-hover:scale-110 transition-transform" />
                </button>
              </div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="relative mb-16"
              >
                <input 
                  autoFocus
                  type="text" 
                  placeholder="Mahsulot nomini yoki kategoriyani yozing..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border-2 border-white/10 rounded-[32px] py-8 pl-10 pr-24 text-3xl text-white placeholder:text-white/20 focus:outline-none focus:border-strawberry focus:bg-white/10 focus:shadow-[0_0_50px_rgba(255,99,33,0.1)] transition-all duration-500"
                />
                <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center gap-4">
                  {searchQuery && (
                    <button onClick={() => setSearchQuery('')} className="text-white/40 hover:text-white transition-colors">
                      <X size={20} />
                    </button>
                  )}
                  <div className="w-px h-8 bg-white/10" />
                  <Search size={24} className="text-strawberry" />
                </div>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="md:col-span-2">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-white/60 text-xs font-bold uppercase tracking-[0.2em]">Natijalar</h3>
                    {searchQuery && <span className="text-strawberry text-xs font-bold">{filteredProducts.length} ta topildi</span>}
                  </div>
                  
                  <div className="grid grid-cols-1 gap-4">
                    {searchQuery && filteredProducts.length > 0 ? (
                      filteredProducts.map((product, idx) => (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          key={product.id}
                        >
                          <Link 
                            to={`/product/${product.id}`}
                            onClick={() => setIsSearchOpen(false)}
                            className="flex items-center gap-6 p-5 rounded-[32px] bg-white/5 hover:bg-white/10 transition-all border border-white/5 group hover:border-strawberry/30"
                          >
                            <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-xl">
                              <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                            </div>
                            <div className="flex-1">
                              <div className="flex justify-between items-start mb-1">
                                <h4 className="text-white text-xl font-bold group-hover:text-strawberry transition-colors">{product.name}</h4>
                                <span className="text-strawberry font-serif font-bold text-lg">{product.price.toLocaleString()} so'm</span>
                              </div>
                              <p className="text-white/40 text-sm mb-3">{product.category}</p>
                              <div className="flex items-center gap-1 text-gold">
                                {[1, 2, 3, 4, 5].map(s => <Star key={s} size={12} fill={s <= Math.floor(product.rating) ? "currentColor" : "none"} />)}
                                <span className="text-[10px] text-white/20 ml-1">({product.reviewsCount})</span>
                              </div>
                            </div>
                            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 group-hover:bg-strawberry transition-all duration-500 -translate-x-4 group-hover:translate-x-0">
                              <ChevronRight size={20} />
                            </div>
                          </Link>
                        </motion.div>
                      ))
                    ) : searchQuery ? (
                      <div className="text-center py-20 bg-white/5 rounded-[40px] border border-dashed border-white/10">
                        <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 text-white/20">
                          <Search size={40} />
                        </div>
                        <p className="text-white/40 text-xl font-medium">Hech narsa topilmadi</p>
                        <p className="text-white/20 text-sm mt-2">Boshqa so'z bilan qidirib ko'ring</p>
                      </div>
                    ) : (
                      <div className="text-center py-20 bg-white/5 rounded-[40px] border border-dashed border-white/10">
                        <p className="text-white/40 text-lg">Qidirishni boshlang...</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-12">
                  <div>
                    <h3 className="text-white/60 text-xs font-bold uppercase tracking-[0.2em] mb-8">Ommabop qidiruvlar</h3>
                    <div className="flex flex-wrap gap-3">
                      {['Tort', 'Kapkek', 'Shokolad', 'Qulupnay', 'Premium', 'Mevali'].map((tag, idx) => (
                        <motion.button 
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.2 + idx * 0.05 }}
                          key={tag}
                          onClick={() => setSearchQuery(tag)}
                          className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white text-sm font-bold hover:bg-strawberry hover:border-strawberry hover:shadow-lg hover:shadow-strawberry/20 transition-all duration-300"
                        >
                          {tag}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
