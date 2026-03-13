import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Shop } from "./pages/Shop";
import { ProductDetail } from "./pages/ProductDetail";
import { Cart } from "./pages/Cart";
import { Wishlist } from "./pages/Wishlist";
import { CustomOrder } from "./pages/CustomOrder";
import { About } from "./pages/About";
import { AdminDashboard } from "./pages/AdminDashboard";
import { AdminLogin } from "./pages/AdminLogin";

import { Profile } from "./pages/Profile";
import { Settings } from "./pages/Settings";
import { Auth } from "./pages/Auth";
import { useApp } from "./context/AppContext";
import { doc, updateDoc, arrayUnion } from "firebase/firestore";
import { db } from "./firebase";

const PageTracker = () => {
  const location = useLocation();
  const { user } = useApp();

  useEffect(() => {
    const currentActivityId = localStorage.getItem('currentActivityId');
    if (currentActivityId && user) {
      try {
        updateDoc(doc(db, 'activity', currentActivityId), {
          pages: arrayUnion(location.pathname)
        });
      } catch (error) {
        console.error("Error updating activity pages:", error);
      }
    }
  }, [location.pathname, user]);

  return null;
};

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useApp();
  return (
    <>
      <PageTracker />
      {children}
      {!user && <Auth />}
    </>
  );
};

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Routes>
            {/* Admin Routes */}
            <Route
              path="/admin"
              element={
                isAdmin ? (
                  <AdminDashboard />
                ) : (
                  <AdminLogin onLogin={() => setIsAdmin(true)} />
                )
              }
            />

            {/* Public Routes */}
            <Route
              path="*"
              element={
                <ProtectedRoute>
                  <Navbar />
                  <div className="flex-grow">
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/shop" element={<Shop />} />
                      <Route path="/product/:id" element={<ProductDetail />} />
                      <Route path="/cart" element={<Cart />} />
                      <Route path="/wishlist" element={<Wishlist />} />
                      <Route path="/custom" element={<CustomOrder />} />
                      <Route path="/about" element={<About />} />
                      <Route path="/profile" element={<Profile />} />
                      <Route path="/settings" element={<Settings />} />
                    </Routes>
                  </div>
                  <Footer />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </Router>
    </AppProvider>
  );
}
