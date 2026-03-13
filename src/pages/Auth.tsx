import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { Phone, User, Mail, Calendar, ArrowRight, Camera } from "lucide-react";
import { db, storage } from "../firebase";
import { doc, setDoc, updateDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export const Auth = () => {
  const navigate = useNavigate();
  const { setUser } = useApp();
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    birthDate: "",
    phone: "",
    email: "",
    photo: null as File | null,
  });

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, "");
    let formatted = "";
    if (digits.length > 0) {
      formatted = "+" + digits.substring(0, 3);
      if (digits.length > 3) formatted += " " + digits.substring(3, 5);
      if (digits.length > 5) formatted += " " + digits.substring(5, 8);
      if (digits.length > 8) formatted += " " + digits.substring(8, 10);
      if (digits.length > 10) formatted += " " + digits.substring(10, 12);
    }
    return formatted;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    if (formatted.length <= 17) {
      setFormData({ ...formData, phone: formatted });
    }
  };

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

  const uploadPhotoInBackground = async (userId: string, photoFile: File) => {
    try {
      const resizedPhoto = await resizeImage(photoFile);
      const storageRef = ref(storage, `users/${userId}/profile.jpg`);
      await uploadBytes(storageRef, resizedPhoto);
      const photoURL = await getDownloadURL(storageRef);
      // Update Firestore with the photoURL
      await updateDoc(doc(db, 'users', userId), { photoURL });
    } catch (error) {
      console.error("Error uploading photo", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setIsLoading(true);
    try {
      const userId = Date.now().toString(); // Simple unique ID
      let photoURL: string | null = null;

      // Create data URL preview if photo is provided
      if (formData.photo) {
        photoURL = await new Promise((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(formData.photo!);
        });
      }

      const userData = {
        uid: userId,
        firstName: formData.firstName,
        lastName: formData.lastName,
        birthDate: formData.birthDate,
        phone: formData.phone,
        email: formData.email,
        photoURL: photoURL,
        role: 'user',
        registeredAt: new Date().toISOString(),
      };

      // Save user data to Firestore immediately
      await setDoc(doc(db, 'users', userId), userData);
      setUser(userData as any);
      localStorage.setItem('userId', userId);

      // Navigate immediately
      navigate('/');

      // Upload photo in background if provided
      if (formData.photo) {
        uploadPhotoInBackground(userId, formData.photo);
      }
    } catch (error) {
      console.error("Error saving user details", error);
      alert("Ro'yxatdan o'tishda xatolik yuz berdi. Iltimos, qaytadan urinib ko'ring.");
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-chocolate/40 backdrop-blur-sm flex items-center justify-center px-6 py-12 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden my-auto"
      >
        <div className="bg-strawberry p-8 text-white text-center">
          <h1 className="text-3xl font-serif font-bold mb-2">Xush Kelibsiz!</h1>
          <p className="text-white/80 text-sm">
            Davom etish uchun ro'yxatdan o'ting
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-4">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-chocolate/30" size={20} />
              <input
                type="text"
                placeholder="Ismingiz"
                required
                className="w-full pl-12 pr-4 py-4 bg-cream/50 rounded-2xl border border-transparent focus:border-strawberry focus:bg-white transition-all outline-none"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              />
            </div>

            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-chocolate/30" size={20} />
              <input
                type="text"
                placeholder="Familiyangiz"
                required
                className="w-full pl-12 pr-4 py-4 bg-cream/50 rounded-2xl border border-transparent focus:border-strawberry focus:bg-white transition-all outline-none"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              />
            </div>

            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-chocolate/30" size={20} />
              <input
                type="date"
                required
                className="w-full pl-12 pr-4 py-4 bg-cream/50 rounded-2xl border border-transparent focus:border-strawberry focus:bg-white transition-all outline-none"
                value={formData.birthDate}
                onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
              />
            </div>

            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-chocolate/30" size={20} />
              <input
                type="tel"
                placeholder="+998 90 123 45 67"
                required
                className="w-full pl-12 pr-4 py-4 bg-cream/50 rounded-2xl border border-transparent focus:border-strawberry focus:bg-white transition-all outline-none"
                value={formData.phone}
                onChange={handlePhoneChange}
              />
            </div>

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-chocolate/30" size={20} />
              <input
                type="email"
                placeholder="Email (ixtiyoriy)"
                className="w-full pl-12 pr-4 py-4 bg-cream/50 rounded-2xl border border-transparent focus:border-strawberry focus:bg-white transition-all outline-none"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div className="relative">
              <Camera className="absolute left-4 top-1/2 -translate-y-1/2 text-chocolate/30" size={20} />
              <input
                type="file"
                className="w-full pl-12 pr-4 py-4 bg-cream/50 rounded-2xl border border-transparent focus:border-strawberry focus:bg-white transition-all outline-none"
                onChange={(e) => setFormData({ ...formData, photo: e.target.files ? e.target.files[0] : null })}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-strawberry text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-strawberry-dark transition-all shadow-lg shadow-strawberry/20 disabled:opacity-50"
          >
            {isLoading ? "Saqlanmoqda..." : "Ro'yxatdan O'tish"}
            {!isLoading && <ArrowRight size={20} />}
          </button>
        </form>
      </motion.div>
    </div>
  );
};
