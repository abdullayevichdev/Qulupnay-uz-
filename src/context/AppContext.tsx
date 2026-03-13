import React, { createContext, useContext, useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, getDoc, setDoc, updateDoc, onSnapshot, collection, addDoc } from 'firebase/firestore';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  isCustom?: boolean;
  details?: any;
}

interface UserProfile {
  uid: string;
  firstName: string;
  lastName: string;
  birthDate: string;
  phone: string;
  email: string;
  photoURL?: string;
  role?: string;
}

interface AppContextType {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
  fontFamily: string;
  setFontFamily: (font: string) => void;
  isAuthReady: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [fontFamily, setFontFamily] = useState(() => localStorage.getItem('app_font') || 'Inter');
  const [activityId, setActivityId] = useState<string | null>(null);
  
  // Load User from localStorage and listen for updates
  useEffect(() => {
    const userId = localStorage.getItem('userId');
    if (userId) {
      const userDocRef = doc(db, 'users', userId);
      // Set up real-time listener for user data changes
      const unsub = onSnapshot(userDocRef, (docSnapshot) => {
        if (docSnapshot.exists()) {
          setUser(docSnapshot.data() as UserProfile);
        }
        setIsAuthReady(true);
      });
      return () => unsub();
    } else {
      setIsAuthReady(true);
    }
  }, []);

  // Track Activity
  useEffect(() => {
    if (user && isAuthReady) {
      const startActivity = async () => {
        try {
          const activityRef = await addDoc(collection(db, 'activity'), {
            userId: user.uid,
            name: `${user.firstName} ${user.lastName}`,
            loginTime: new Date().toISOString(),
            logoutTime: null,
            duration: 'Active',
            pages: []
          });
          setActivityId(activityRef.id);
          localStorage.setItem('currentActivityId', activityRef.id);
        } catch (error) {
          console.error("Error creating activity", error);
        }
      };
      startActivity();
    }
  }, [user, isAuthReady]);

  // Load Cart and Wishlist
  useEffect(() => {
    if (user && isAuthReady) {
      const cartUnsub = onSnapshot(doc(db, 'users', user.uid, 'data', 'cart'), (doc) => {
        if (doc.exists()) setCart(doc.data().items || []);
      });
      const wishlistUnsub = onSnapshot(doc(db, 'users', user.uid, 'data', 'wishlist'), (doc) => {
        if (doc.exists()) setWishlist(doc.data().items || []);
      });
      return () => {
        cartUnsub();
        wishlistUnsub();
      };
    }
  }, [user, isAuthReady]);

  // Sync Cart to Firestore
  useEffect(() => {
    if (user && isAuthReady) {
      setDoc(doc(db, 'users', user.uid, 'data', 'cart'), { items: cart });
    }
  }, [cart, user, isAuthReady]);

  // Sync Wishlist to Firestore
  useEffect(() => {
    if (user && isAuthReady) {
      setDoc(doc(db, 'users', user.uid, 'data', 'wishlist'), { items: wishlist });
    }
  }, [wishlist, user, isAuthReady]);

  useEffect(() => {
    localStorage.setItem('app_font', fontFamily);
    document.documentElement.style.setProperty('--app-font', `"${fontFamily}"`);
  }, [fontFamily]);

  const addToCart = (item: CartItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id && i.isCustom === item.isCustom);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, item];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (id: string) => {
    setWishlist(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <AppContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, wishlist, toggleWishlist, user, setUser, fontFamily, setFontFamily, isAuthReady }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
