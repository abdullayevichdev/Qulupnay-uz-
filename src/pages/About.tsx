import React from 'react';
import { motion } from 'motion/react';
import { Heart, ShieldCheck, Truck, Clock, Star } from 'lucide-react';

export const About = () => {
  const stats = [
    { label: 'Yillik Tajriba', value: '10+' },
    { label: 'Mamnun Mijozlar', value: '5000+' },
    { label: 'Tort Turlari', value: '100+' },
    { label: 'Usta Qandolatchilar', value: '12' },
  ];

  const features = [
    {
      icon: Heart,
      title: 'Mehr bilan tayyorlangan',
      desc: 'Har bir shirinligimizga qalbimiz qo\'rini baxsh etamiz.'
    },
    {
      icon: ShieldCheck,
      title: 'Sifat kafolati',
      desc: 'Faqat eng sara va tabiiy mahsulotlardan foydalanamiz.'
    },
    {
      icon: Truck,
      title: 'Tezkor yetkazib berish',
      desc: 'Namangan shahar bo\'ylab buyurtmangizni o\'z vaqtida yetkazamiz.'
    }
  ];

  return (
    <div className="min-h-screen bg-cream pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <span className="bg-strawberry/10 text-strawberry text-xs font-bold px-4 py-2 rounded-full uppercase tracking-widest">
              Biz Haqimizda
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-chocolate leading-tight">
              Sizning shirin lahzalaringiz hamkori
            </h1>
            <p className="text-chocolate/60 text-lg leading-relaxed">
              "Qulupnay.uz" - bu shunchaki qandolatxonasi emas. Bu 10 yildan ortiq vaqt davomida 
              Namangan ahliga quvonch ulashib kelayotgan oilaviy brenddir. Biz har bir tortni 
              san\'at asari deb bilamiz.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-6">
              {stats.map((stat, i) => (
                <div key={i}>
                  <div className="text-3xl font-serif font-bold text-strawberry">{stat.value}</div>
                  <div className="text-sm text-chocolate/40 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="aspect-square rounded-[40px] overflow-hidden shadow-2xl">
              <img 
                src="https://im.pluckk.in/unsafe/1920x0/uploads/30300-2.png" 
                alt="Bizning oshxonamiz" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-xl hidden md:block max-w-xs border border-chocolate/5">
              <div className="flex gap-1 text-gold mb-2">
                {[1, 2, 3, 4, 5].map(s => <Star key={s} size={16} fill="currentColor" />)}
              </div>
              <p className="text-sm text-chocolate italic">
                "Namangandagi eng mazali va sifatli tortlar aynan shu yerda!"
              </p>
              <p className="text-xs font-bold mt-4 text-chocolate/40 uppercase tracking-widest">— Mijozimiz</p>
            </div>
          </motion.div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-10 rounded-[40px] border border-chocolate/5 hover:shadow-xl transition-all group"
            >
              <div className="w-16 h-16 rounded-2xl bg-cream flex items-center justify-center text-strawberry mb-6 group-hover:scale-110 transition-transform">
                <f.icon size={32} />
              </div>
              <h3 className="text-xl font-serif font-bold text-chocolate mb-4">{f.title}</h3>
              <p className="text-chocolate/60 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Story Section */}
        <div className="bg-chocolate text-white rounded-[60px] p-12 md:p-24 overflow-hidden relative">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8">Bizning Maqsadimiz</h2>
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              Bizning asosiy maqsadimiz - har bir xonadonga shirinlik orqali bayram kayfiyatini olib kirish. 
              Biz an\'anaviy retseptlarni zamonaviy texnologiyalar bilan birlashtirib, 
              takrorlanmas ta\'m yaratamiz.
            </p>
            <motion.a 
              whileTap={{ scale: 0.95 }}
              href="https://t.me/qulupnay_uz" 
              target="_blank" 
              rel="noreferrer"
              className="btn-primary bg-white text-chocolate hover:bg-strawberry hover:text-white inline-block"
            >
              Biz bilan bog'laning
            </motion.a>
          </div>
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 hidden lg:block">
            <img 
              src="https://im.pluckk.in/unsafe/1920x0/uploads/30300-2.png" 
              alt="" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
