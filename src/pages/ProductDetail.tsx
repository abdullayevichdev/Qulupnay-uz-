import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Star, Heart, ShoppingBag, Truck, Clock, ShieldCheck, 
  ChevronRight, Minus, Plus, Share2, MessageSquare, User, X
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MOCK_PRODUCTS } from '../data/products';

export const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart, toggleWishlist, wishlist } = useApp();
  const [quantity, setQuantity] = useState(1);
  const product = MOCK_PRODUCTS.find(p => p.id === id) || MOCK_PRODUCTS[0];
  
  const [selectedWeight, setSelectedWeight] = useState(`${product.weight}kg`);
  const [mainImage, setMainImage] = useState(product.image);
  const [activeTab, setActiveTab] = useState('description');
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');
  
  const isWishlisted = wishlist.includes(product.id);

  // Calculate price based on weight
  const weightNum = parseFloat(selectedWeight);
  const calculatedPrice = (product.price / product.weight) * weightNum;

  const getGalleryImage = (url: string, quality: string) => {
    if (url.includes('unsplash.com')) {
      return `${url}&auto=format&fit=crop&w=800&q=${quality}`;
    }
    return url;
  };

  // Mock gallery images
  const galleryImages = [
    product.image,
    getGalleryImage(product.image, '60'),
    getGalleryImage(product.image, '70'),
    getGalleryImage(product.image, '50')
  ];

  const weightOptions = product.weight < 1 
    ? [`${product.weight}kg`, `${product.weight * 2}kg`, `${product.weight * 3}kg`]
    : [`${Math.max(0.5, product.weight - 0.5)}kg`, `${product.weight}kg`, `${product.weight + 1}kg`];

  const [reviews, setReviews] = useState([
    { id: 1, user: "Malika Ahmedova", rating: 5, date: "10 Mart, 2024", comment: "Tort juda mazali va chiroyli chiqdi! Namanganda bunday sifatli va premium tortlarni topish qiyin edi. Rahmat!" },
    { id: 2, user: "Jasur Bekmirzayev", rating: 4, date: "5 Mart, 2024", comment: "Sifati juda yaxshi, faqat yetkazib berish biroz kechikdi. Lekin ta'mi uchun arziydi." },
    { id: 3, user: "Zilola Karimova", rating: 5, date: "1 Mart, 2024", comment: "Bolalarimga juda yoqdi. Bezaklari xuddi rasmdagidek ekan." }
  ]);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewComment.trim()) return;

    const newReview = {
      id: Date.now(),
      user: "Siz (Foydalanuvchi)",
      rating: newReviewRating,
      date: "Hozir",
      comment: newReviewComment
    };

    setReviews([newReview, ...reviews]);
    setNewReviewComment('');
    setNewReviewRating(5);
    setIsReviewModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-cream pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-chocolate/40 mb-12">
          <Link to="/" className="hover:text-strawberry transition-colors">Asosiy</Link>
          <ChevronRight size={12} />
          <Link to="/shop" className="hover:text-strawberry transition-colors">Katalog</Link>
          <ChevronRight size={12} />
          <span className="text-chocolate">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-24">
          {/* Image Gallery */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="aspect-square rounded-[40px] overflow-hidden shadow-2xl border border-white/20">
              <img
                src={mainImage}
                alt={product.name}
                className="w-full h-full object-cover transition-all duration-500"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop';
                }}
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {galleryImages.map((img, i) => (
                <div 
                  key={i} 
                  onClick={() => setMainImage(img)}
                  className={`aspect-square rounded-2xl overflow-hidden cursor-pointer border-2 transition-all ${mainImage === img ? 'border-strawberry' : 'border-transparent hover:border-strawberry/50'}`}
                >
                  <img
                    src={img}
                    alt=""
                    className={`w-full h-full object-cover transition-opacity ${mainImage === img ? 'opacity-100' : 'opacity-60 hover:opacity-100'}`}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop';
                    }}
                  />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="bg-strawberry/10 text-strawberry text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                  {product.category}
                </span>
                <div className="flex gap-2">
                  <motion.button 
                    whileTap={{ scale: 0.9 }}
                    className="p-3 bg-white rounded-full text-chocolate hover:text-strawberry shadow-sm transition-all"
                  >
                    <Share2 size={18} />
                  </motion.button>
                  <motion.button 
                    whileTap={{ scale: 0.9 }}
                    onClick={() => toggleWishlist(product.id)}
                    className={`p-3 rounded-full shadow-sm transition-all ${isWishlisted ? 'bg-strawberry text-white' : 'bg-white text-chocolate hover:text-strawberry'}`}
                  >
                    <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
                  </motion.button>
                </div>
              </div>
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-chocolate mb-4 leading-tight">{product.name}</h1>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-1 text-gold">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} size={16} fill={s <= Math.floor(product.rating) ? "currentColor" : "none"} />)}
                  <span className="text-sm font-bold ml-1">{product.rating}</span>
                </div>
                <span className="text-chocolate/40 text-sm font-medium">({product.reviewsCount} ta fikr)</span>
              </div>
            </div>

            <div className="text-3xl font-serif font-bold text-strawberry">
              {calculatedPrice.toLocaleString()} <span className="text-sm uppercase tracking-widest">so'm</span>
            </div>

            <p className="text-chocolate/60 leading-relaxed font-light">
              {product.description}
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-2xl flex items-center gap-4 border border-chocolate/5">
                <div className="w-10 h-10 rounded-xl bg-cream flex items-center justify-center text-strawberry">
                  <Clock size={20} />
                </div>
                <div>
                  <div className="text-[10px] text-chocolate/40 uppercase font-bold">Tayyorlanish</div>
                  <div className="text-sm font-bold">{product.prepTime}</div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-2xl flex items-center gap-4 border border-chocolate/5">
                <div className="w-10 h-10 rounded-xl bg-cream flex items-center justify-center text-strawberry">
                  <Truck size={20} />
                </div>
                <div>
                  <div className="text-[10px] text-chocolate/40 uppercase font-bold">Yetkazib berish</div>
                  <div className="text-sm font-bold">Bepul</div>
                </div>
              </div>
            </div>

            {/* Options */}
            <div className="space-y-6 pt-8 border-t border-chocolate/5">
              <div className="flex items-center gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] text-chocolate/40 uppercase font-bold tracking-widest">Og'irligi</label>
                  <div className="flex gap-2">
                    {weightOptions.map(w => (
                      <motion.button 
                        whileTap={{ scale: 0.95 }}
                        key={w} 
                        onClick={() => setSelectedWeight(w)}
                        className={`px-4 py-2 rounded-xl text-sm font-bold border-2 transition-all ${selectedWeight === w ? 'border-strawberry bg-strawberry text-white shadow-lg shadow-strawberry/20' : 'border-chocolate/5 bg-white text-chocolate hover:border-strawberry'}`}
                      >
                        {w}
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="flex items-center bg-white rounded-2xl p-1 border border-chocolate/5">
                  <motion.button 
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 flex items-center justify-center text-chocolate hover:text-strawberry transition-colors"
                  >
                    <Minus size={18} />
                  </motion.button>
                  <span className="w-12 text-center font-bold">{quantity}</span>
                  <motion.button 
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 flex items-center justify-center text-chocolate hover:text-strawberry transition-colors"
                  >
                    <Plus size={18} />
                  </motion.button>
                </div>
                <motion.button 
                  whileTap={{ scale: 0.95 }}
                  onClick={() => addToCart({ ...product, price: calculatedPrice, quantity })}
                  className="flex-1 btn-primary flex items-center justify-center gap-3 py-4 !rounded-full"
                >
                  <ShoppingBag size={20} />
                  Savatga Qo'shish
                </motion.button>
              </div>
            </div>

            {/* Ingredients */}
            <div className="pt-8 space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-widest text-chocolate">Tarkibi</h4>
              <div className="flex flex-wrap gap-2">
                {product.ingredients.map((ing, i) => (
                  <span key={i} className="px-3 py-1.5 bg-white rounded-lg text-xs font-medium text-chocolate/60 border border-chocolate/5">
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tabs Section */}
        <div className="border-t border-chocolate/5 pt-16">
          <div className="flex gap-12 mb-12 border-b border-chocolate/5">
            {[
              { id: 'description', name: 'Tavsif' },
              { id: 'reviews', name: `Fikrlar (${product.reviewsCount})` },
              { id: 'delivery', name: 'Yetkazib berish' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-4 text-sm font-bold uppercase tracking-widest transition-all relative ${activeTab === tab.id ? 'text-strawberry' : 'text-chocolate/40 hover:text-chocolate'}`}
              >
                {tab.name}
                {activeTab === tab.id && (
                  <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-strawberry" />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'description' && (
              <motion.div
                key="description"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="max-w-3xl space-y-6 text-chocolate/60 leading-relaxed"
              >
                <p>{product.description}</p>
                <p>Bizning tortlarimiz faqat eng yangi va tabiiy mahsulotlardan tayyorlanadi. Har bir buyurtma uchun alohida yondashuv va mehr bilan yondashamiz.</p>
              </motion.div>
            )}

            {activeTab === 'reviews' && (
              <motion.div
                key="reviews"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-12"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {reviews.map(review => (
                    <div key={review.id} className="bg-white p-8 rounded-[32px] shadow-sm border border-chocolate/5">
                      <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-soft-pink flex items-center justify-center text-strawberry">
                            <User size={24} />
                          </div>
                          <div>
                            <div className="font-bold text-chocolate">{review.user}</div>
                            <div className="text-xs text-chocolate/40">{review.date}</div>
                          </div>
                        </div>
                        <div className="flex gap-1 text-gold">
                          {[1, 2, 3, 4, 5].map(s => <Star key={s} size={14} fill={s <= review.rating ? "currentColor" : "none"} />)}
                        </div>
                      </div>
                      <p className="text-chocolate/60 leading-relaxed italic">"{review.comment}"</p>
                    </div>
                  ))}
                </div>
                
                <button 
                  onClick={() => setIsReviewModalOpen(true)}
                  className="btn-outline !rounded-full flex items-center gap-2"
                >
                  <MessageSquare size={18} />
                  Fikr qoldirish
                </button>
              </motion.div>
            )}

            {activeTab === 'delivery' && (
              <motion.div
                key="delivery"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="max-w-3xl space-y-6 text-chocolate/60 leading-relaxed"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-strawberry/10 flex items-center justify-center text-strawberry shrink-0">
                    <Truck size={20} />
                  </div>
                  <div>
                    <h5 className="font-bold text-chocolate mb-1">Namangan shahar bo'ylab</h5>
                    <p>Yetkazib berish 2 soat ichida amalga oshiriladi. 500,000 so'mdan yuqori buyurtmalar uchun yetkazib berish bepul.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-strawberry/10 flex items-center justify-center text-strawberry shrink-0">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h5 className="font-bold text-chocolate mb-1">Sifat kafolati</h5>
                    <p>Mahsulot yetkazib berilganda uning sifatini tekshirib olishingiz mumkin. Agar sizga yoqmasa, biz uni almashtirib beramiz.</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Review Modal */}
      <AnimatePresence>
        {isReviewModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-chocolate/40 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-[40px] p-8 md:p-12 w-full max-w-xl shadow-2xl relative"
            >
              <button 
                onClick={() => setIsReviewModalOpen(false)}
                className="absolute top-8 right-8 p-2 text-chocolate/40 hover:text-strawberry transition-colors"
              >
                <X size={24} />
              </button>

              <h3 className="text-3xl font-serif font-bold text-chocolate mb-2">Fikr qoldirish</h3>
              <p className="text-chocolate/40 mb-8">Ushbu mahsulot haqidagi taassurotlaringiz bilan o'rtoqlashing</p>

              <form onSubmit={handleSubmitReview} className="space-y-8">
                <div className="space-y-4">
                  <label className="text-xs font-bold uppercase tracking-widest text-chocolate/40">Baholash</label>
                  <div className="flex gap-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReviewRating(star)}
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${star <= newReviewRating ? 'bg-gold text-white shadow-lg shadow-gold/20' : 'bg-cream text-chocolate/20 hover:bg-cream/80'}`}
                      >
                        <Star size={24} fill={star <= newReviewRating ? "currentColor" : "none"} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-xs font-bold uppercase tracking-widest text-chocolate/40">Sizning fikringiz</label>
                  <textarea
                    required
                    value={newReviewComment}
                    onChange={(e) => setNewReviewComment(e.target.value)}
                    placeholder="Mahsulot sizga yoqdimi? Ta'mi qanday?..."
                    className="w-full bg-cream rounded-3xl p-6 border-none focus:ring-2 focus:ring-strawberry h-40 shadow-inner text-chocolate"
                  />
                </div>

                <button type="submit" className="w-full btn-primary py-5 !rounded-full shadow-xl shadow-strawberry/20">
                  Yuborish
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
