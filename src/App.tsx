import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './lib/firebase';

// Pages - to be created
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import CreateInvitation from './pages/CreateInvitation';
import PublicInvitation from './pages/PublicInvitation';
import Login from './pages/Login';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-editorial-bg text-editorial-text font-serif-alt italic">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-t border-editorial-text animate-spin mb-8"></div>
          <p className="text-xl tracking-[0.2em] uppercase font-sans font-bold text-editorial-accent">NikahYuk <span className="opacity-30">Studio</span></p>
          <p className="mt-2 opacity-40">Curating your experience...</p>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Toaster position="top-center" />
      <Routes>
        <Route path="/" element={<Home user={user} />} />
        <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
        <Route 
          path="/dashboard" 
          element={user ? <Dashboard user={user} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/create" 
          element={user ? <CreateInvitation user={user} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/edit/:id" 
          element={user ? <CreateInvitation user={user} isEditing /> : <Navigate to="/login" />} 
        />
        <Route path="/invitation/:slug" element={<PublicInvitation />} />
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}
