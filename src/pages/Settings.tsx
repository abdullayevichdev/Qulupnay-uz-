import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { User, Phone, Calendar, Save, ArrowLeft, Check, Camera } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { db, storage } from '../firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export const Settings = () => {
  const { user, setUser } = useApp();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    birthDate: user?.birthDate || '',
    phone: user?.phone || '',
    email: user?.email || '',
    photoURL: user?.photoURL || ''
  });

  const [isSaved, setIsSaved] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const resizeImage = (file: File, maxWidth: number = 800): Promise<Blob> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          if (width > maxWidth) {
            height *= maxWidth / width;
            width = maxWidth;
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          canvas.toBlob((blob) => resolve(blob!), 'image/jpeg', 0.8);
        };
      };
    });
  };

  const uploadPhotoInBackground = async (userId: string, photoFile: File, photoPreview: string) => {
    try {
      const resizedPhoto = await resizeImage(photoFile);
      const storageRef = ref(storage, `users/${userId}/profile.jpg`);
      await uploadBytes(storageRef, resizedPhoto);
      const storageURL = await getDownloadURL(storageRef);

      // Update Firestore with the Storage URL once upload is complete
      await updateDoc(doc(db, 'users', userId), { photoURL: storageURL });
    } catch (error) {
      console.error('Error uploading photo', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Prepare updated data
      const updatedData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        birthDate: formData.birthDate,
        phone: formData.phone,
        email: formData.email,
        photoURL: formData.photoURL,
      };

      // Update Firestore immediately
      await updateDoc(doc(db, 'users', user!.uid), updatedData);

      // Update context immediately
      setUser({ ...user, ...updatedData } as any);

      // Reset photo file and show success
      setPhotoFile(null);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);

      // Upload photo to Storage in background if provided
      if (photoFile) {
        uploadPhotoInBackground(user!.uid, photoFile, formData.photoURL!);
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Profilni yangilashda xatolik yuz berdi');
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhotoFile(file);
      // Preview the image locally
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, photoURL: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  if (!user) {
    navigate('/');
    return null;
  }

  return (
    <div className="min-h-screen bg-cream pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={() => navigate('/profile')}
            className="p-2 rounded-full bg-white text-chocolate hover:bg-strawberry hover:text-white transition-all shadow-sm"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-3xl font-serif font-bold text-chocolate">Sozlamalar</h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[40px] p-8 md:p-12 shadow-sm border border-chocolate/5"
        >
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-10">
            <div className="relative group">
              <div className="w-24 h-24 rounded-full overflow-hidden bg-cream border-4 border-white shadow-lg flex items-center justify-center">
                {formData.photoURL ? (
                  <img src={formData.photoURL} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <User size={40} className="text-strawberry/50" />
                )}
              </div>
              <button 
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute inset-0 flex items-center justify-center bg-black/40 text-white opacity-0 group-hover:opacity-100 transition-opacity rounded-full cursor-pointer"
              >
                <Camera size={24} />
              </button>
              <input 
                ref={fileInputRef}
                type="file" 
                accept="image/*" 
                className="hidden" 
                onChange={handleImageUpload} 
              />
            </div>
            <div className="text-center sm:text-left mt-2">
              <h2 className="text-2xl font-serif font-bold text-chocolate mb-2">Profil Ma'lumotlari</h2>
              <p className="text-xs text-chocolate/40 uppercase font-bold tracking-widest">Shaxsiy ma'lumotlaringizni tahrirlang</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] text-chocolate/40 uppercase font-bold tracking-widest ml-4">Ism</label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="w-full bg-cream rounded-2xl py-4 px-6 focus:ring-2 focus:ring-strawberry outline-none text-chocolate font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] text-chocolate/40 uppercase font-bold tracking-widest ml-4">Familya</label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className="w-full bg-cream rounded-2xl py-4 px-6 focus:ring-2 focus:ring-strawberry outline-none text-chocolate font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] text-chocolate/40 uppercase font-bold tracking-widest ml-4">Tug'ilgan Sana</label>
              <div className="relative">
                <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 text-chocolate/20" size={18} />
                <input
                  type="date"
                  value={formData.birthDate}
                  onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                  className="w-full bg-cream rounded-2xl py-4 pl-14 pr-6 focus:ring-2 focus:ring-strawberry outline-none text-chocolate font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] text-chocolate/40 uppercase font-bold tracking-widest ml-4">Telefon Raqam</label>
              <div className="relative">
                <Phone className="absolute left-6 top-1/2 -translate-y-1/2 text-chocolate/20" size={18} />
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-cream rounded-2xl py-4 pl-14 pr-6 focus:ring-2 focus:ring-strawberry outline-none text-chocolate font-medium"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-5 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all ${
                isSaved ? 'bg-green-500 text-white' : 'bg-strawberry text-white hover:shadow-xl hover:shadow-strawberry/20 disabled:opacity-50'
              }`}
            >
              {isSaved ? (
                <>
                  <Check size={20} />
                  Saqlandi
                </>
              ) : isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Saqlanmoqda...
                </>
              ) : (
                <>
                  <Save size={20} />
                  O'zgarishlarni Saqlash
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};
