import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, Check, Cake, Droplets, Sparkles, MessageSquare, Calendar } from 'lucide-react';
import { useApp } from '../context/AppContext';

const STEPS = [
  { id: 'size', name: 'O\'lcham', icon: Cake },
  { id: 'flavor', name: 'Ta\'m', icon: Droplets },
  { id: 'cream', name: 'Krem', icon: Sparkles },
  { id: 'decoration', name: 'Dekor', icon: Sparkles },
  { id: 'message', name: 'Yozuv', icon: MessageSquare },
  { id: 'date', name: 'Sana', icon: Calendar },
];

const OPTIONS = {
  size: [
    { id: 's', name: 'Kichik (1-1.5 kg)', price: 150000 },
    { id: 'm', name: 'O\'rtacha (2-2.5 kg)', price: 250000 },
    { id: 'l', name: 'Katta (3-4 kg)', price: 400000 },
    { id: 'xl', name: 'Premium (5+ kg)', price: 600000 },
  ],
  flavor: [
    { id: 'vanilla', name: 'Vanilli', price: 0 },
    { id: 'chocolate', name: 'Shokoladli', price: 20000 },
    { id: 'strawberry', name: 'Qulupnayli', price: 25000 },
    { id: 'red-velvet', name: 'Red Velvet', price: 30000 },
  ],
  cream: [
    { id: 'cheese', name: 'Cream Cheese', price: 0 },
    { id: 'butter', name: 'Buttercream', price: 0 },
    { id: 'chocolate', name: 'Ganash', price: 15000 },
  ],
  decoration: [
    { id: 'minimal', name: 'Minimalist', price: 0 },
    { id: 'flowers', name: 'Gullar bilan', price: 30000 },
    { id: 'fruits', name: 'Mevalar bilan', price: 40000 },
    { id: 'gold', name: 'Oltin dekor', price: 50000 },
  ]
};

export const CustomCakeBuilder = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState<any>({
    size: null,
    flavor: null,
    cream: null,
    decoration: null,
    message: '',
    date: ''
  });
  const { addToCart } = useApp();

  const handleSelect = (key: string, value: any) => {
    setSelections(prev => ({ ...prev, [key]: value }));
  };

  const calculateTotal = () => {
    let total = 0;
    if (selections.size) total += selections.size.price;
    if (selections.flavor) total += selections.flavor.price;
    if (selections.cream) total += selections.cream.price;
    if (selections.decoration) total += selections.decoration.price;
    return total;
  };

  const isStepComplete = (stepIdx: number) => {
    const step = STEPS[stepIdx].id;
    if (step === 'message' || step === 'date') return true;
    return !!selections[step];
  };

  const canNavigateToStep = (stepIdx: number) => {
    if (stepIdx === 0) return true;
    // Can navigate if previous step is complete
    return isStepComplete(stepIdx - 1);
  };

  const getCustomCakeImage = () => {
    if (selections.flavor?.id === 'chocolate') {
      return 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=512&auto=format&fit=crop';
    }
    if (selections.flavor?.id === 'strawberry') {
      return 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=512&auto=format&fit=crop';
    }
    if (selections.flavor?.id === 'red-velvet') {
      return 'https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?q=80&w=512&auto=format&fit=crop';
    }
    if (selections.decoration?.id === 'fruits') {
      return 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?q=80&w=512&auto=format&fit=crop';
    }
    if (selections.decoration?.id === 'flowers') {
      return 'https://images.unsplash.com/photo-1535254973040-607b474cb8c2?q=80&w=512&auto=format&fit=crop';
    }
    // Default vanilla/minimal
    return 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?q=80&w=512&auto=format&fit=crop';
  };

  const handleFinish = () => {
    if (!selections.size || !selections.flavor || !selections.cream || !selections.decoration) {
      alert('Iltimos, barcha majburiy tanlovlarni amalga oshiring!');
      return;
    }
    const customItem = {
      id: `custom-${Date.now()}`,
      name: 'Maxsus Tort',
      price: calculateTotal(),
      quantity: 1,
      image: getCustomCakeImage(),
      isCustom: true,
      details: selections
    };
    addToCart(customItem);
    alert('Maxsus tortingiz savatga qo\'shildi!');
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif mb-6"
          >
            O'z Tortingizni Yarating
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-chocolate/60 max-w-xl mx-auto text-lg font-light"
          >
            Har bir detalni o'zingiz tanlang. Biz uni siz uchun mukammal darajada, eng sara masalliqlardan tayyorlaymiz.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 items-start">
          {/* Progress Sidebar */}
          <div className="lg:col-span-1 space-y-3">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx === currentStep;
              const isDone = idx < currentStep;
              const isClickable = canNavigateToStep(idx);

              return (
                <motion.button 
                  whileTap={isClickable ? { scale: 0.95 } : {}}
                  key={step.id}
                  disabled={!isClickable}
                  onClick={() => setCurrentStep(idx)}
                  className={`w-full flex items-center gap-4 p-5 rounded-[24px] transition-all duration-500 text-left group ${isActive ? 'bg-strawberry text-white shadow-xl shadow-strawberry/20 scale-105 z-10' : isClickable ? 'bg-cream text-chocolate/60 hover:bg-soft-pink/30' : 'bg-cream/50 text-chocolate/20 cursor-not-allowed'}`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-500 ${isActive ? 'bg-white text-strawberry' : isDone ? 'bg-strawberry text-white' : 'bg-chocolate/5 text-chocolate/20'}`}>
                    {isDone ? <Check size={18} /> : <Icon size={18} />}
                  </div>
                  <div className="flex flex-col">
                    <span className={`text-[10px] uppercase font-bold tracking-widest opacity-60 ${isActive ? 'text-white' : 'text-chocolate/40'}`}>Qadam {idx + 1}</span>
                    <span className="font-bold text-sm">{step.name}</span>
                  </div>
                  {isClickable && !isActive && (
                    <ChevronRight size={16} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Builder Content */}
          <div className="lg:col-span-3 bg-cream rounded-[48px] p-8 md:p-16 min-h-[600px] flex flex-col shadow-sm border border-chocolate/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-strawberry/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="flex-1 relative z-10 flex flex-col xl:flex-row gap-12"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-12">
                    <div className="w-12 h-12 rounded-2xl bg-strawberry text-white flex items-center justify-center shadow-lg shadow-strawberry/20">
                      {React.createElement(STEPS[currentStep].icon, { size: 24 })}
                    </div>
                    <h3 className="text-3xl md:text-4xl font-serif font-bold text-chocolate">{STEPS[currentStep].name}ni tanlang</h3>
                  </div>
                  
                  {currentStep < 4 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {(OPTIONS as any)[STEPS[currentStep].id].map((opt: any) => (
                        <motion.button
                          whileTap={{ scale: 0.98 }}
                          key={opt.id}
                          onClick={() => handleSelect(STEPS[currentStep].id, opt)}
                          className={`group p-8 rounded-[32px] border-2 text-left transition-all duration-500 relative overflow-hidden ${selections[STEPS[currentStep].id]?.id === opt.id ? 'border-strawberry bg-white shadow-2xl scale-[1.02]' : 'border-transparent bg-white/50 hover:bg-white hover:shadow-xl'}`}
                        >
                          {selections[STEPS[currentStep].id]?.id === opt.id && (
                            <div className="absolute top-4 right-4 w-6 h-6 bg-strawberry text-white rounded-full flex items-center justify-center">
                              <Check size={14} />
                            </div>
                          )}
                          <div className="font-bold text-xl mb-2 text-chocolate">{opt.name}</div>
                          <div className="text-sm font-medium text-strawberry">
                            {opt.price > 0 ? `+${opt.price.toLocaleString()} so'm` : 'Standart narx'}
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  ) : currentStep === 4 ? (
                    <div className="space-y-6 max-w-2xl">
                      <label className="text-sm font-bold text-chocolate/40 uppercase tracking-widest block">Tort ustidagi tabrik yozuvi</label>
                      <textarea 
                        className="w-full bg-white rounded-[32px] p-8 border-none focus:ring-2 focus:ring-strawberry h-48 shadow-sm text-lg placeholder:text-chocolate/20"
                        placeholder="Masalan: Tug'ilgan kuning bilan, Asal! (Maksimal 30 ta belgi)"
                        value={selections.message}
                        onChange={(e) => handleSelect('message', e.target.value)}
                      />
                      <p className="text-xs text-chocolate/40 italic">Yozuv qisqa va lo'nda bo'lishi tavsiya etiladi.</p>
                    </div>
                  ) : (
                    <div className="space-y-8 max-w-md">
                      <div className="space-y-4">
                        <label className="text-sm font-bold text-chocolate/40 uppercase tracking-widest block">Yetkazib berish sanasi</label>
                        <input 
                          type="date"
                          className="w-full bg-white rounded-[24px] p-6 border-none focus:ring-2 focus:ring-strawberry shadow-sm text-lg"
                          value={selections.date}
                          onChange={(e) => handleSelect('date', e.target.value)}
                        />
                      </div>
                      <div className="p-6 bg-strawberry/5 rounded-2xl border border-strawberry/10 flex gap-4">
                        <Sparkles className="text-strawberry shrink-0" size={20} />
                        <p className="text-sm text-chocolate/60 leading-relaxed">
                          Maxsus tortlarimizni tayyorlash uchun kamida <span className="font-bold text-strawberry">2 kun</span> vaqt talab etiladi. Iltimos, sanani shunga muvofiq tanlang.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Live Preview */}
                <div className="w-full xl:w-[300px] flex flex-col items-center justify-start pt-4">
                  <div className="sticky top-8 w-full max-w-[300px]">
                    <h4 className="text-sm font-bold text-chocolate/40 uppercase tracking-widest mb-4 text-center">Jonli Ko'rinish</h4>
                    <motion.div 
                      key={getCustomCakeImage()}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="aspect-square w-full rounded-[40px] overflow-hidden shadow-2xl relative border-4 border-white"
                    >
                      <img 
                        src={getCustomCakeImage()} 
                        alt="Custom Cake Preview" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-6">
                        <span className="text-white font-serif font-bold text-xl leading-tight">Sizning Maxsus<br/>Tortingiz</span>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="mt-16 pt-10 border-t border-chocolate/5 flex flex-col sm:flex-row items-center justify-between gap-8 relative z-10">
              <div className="text-center sm:text-left">
                <div className="text-[10px] text-chocolate/40 uppercase font-bold tracking-widest mb-1">Taxminiy Narx</div>
                <div className="text-3xl md:text-4xl font-serif font-bold text-strawberry">{calculateTotal().toLocaleString()} <span className="text-sm uppercase">so'm</span></div>
              </div>
              
              <div className="flex gap-4 w-full sm:w-auto">
                {currentStep > 0 && (
                  <motion.button 
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setCurrentStep(prev => prev - 1)}
                    className="w-14 h-14 rounded-full bg-white text-chocolate hover:bg-strawberry hover:text-white transition-all duration-300 flex items-center justify-center shadow-sm hover:shadow-lg"
                  >
                    <ChevronLeft size={24} />
                  </motion.button>
                )}
                
                {currentStep < STEPS.length - 1 ? (
                  <motion.button 
                    whileTap={isStepComplete(currentStep) ? { scale: 0.95 } : {}}
                    disabled={!isStepComplete(currentStep)}
                    onClick={() => setCurrentStep(prev => prev + 1)}
                    className={`flex-1 sm:flex-none btn-primary flex items-center gap-3 !rounded-full !px-10 ${!isStepComplete(currentStep) ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    Keyingi qadam
                    <ChevronRight size={20} />
                  </motion.button>
                ) : (
                  <motion.button 
                    whileTap={{ scale: 0.95 }}
                    onClick={handleFinish}
                    className="flex-1 sm:flex-none btn-primary !rounded-full !px-10 flex items-center gap-3"
                  >
                    <Check size={20} />
                    Savatga Qo'shish
                  </motion.button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
