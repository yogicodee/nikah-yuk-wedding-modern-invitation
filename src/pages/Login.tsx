import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth, db } from '../lib/firebase';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { toast } from 'react-hot-toast';
import { Heart } from 'lucide-react';
import { motion } from 'motion/react';

export default function Login() {
  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      // Check if user exists in Firestore
      const userRef = doc(db, 'users', user.uid);
      const userSnap = await getDoc(userRef);
      
      if (!userSnap.exists()) {
        await setDoc(userRef, {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          photoURL: user.photoURL,
          createdAt: serverTimestamp(),
        });
      }
      
      toast.success('Selamat datang di NikahYuk!');
    } catch (error) {
      console.error(error);
      toast.error('Gagal masuk. Silakan coba lagi.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-editorial-bg p-8 font-sans">
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-sm flex flex-col items-center text-center"
      >
        <div className="w-12 h-12 bg-editorial-text text-white flex items-center justify-center font-serif-alt italic text-2xl mb-12">N</div>
        
        <span className="text-[10px] uppercase tracking-[0.6em] text-editorial-accent font-bold mb-6">NikahYuk Studio</span>
        <h1 className="text-5xl font-display font-bold italic mb-6 leading-tight">Access Your Collection</h1>
        <p className="text-editorial-text/50 mb-12 font-serif-alt italic text-xl leading-relaxed">
          The art of digital celebration. Curated designs for unforgettable moments.
        </p>
        
        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-4 bg-white border border-editorial-border text-editorial-text py-5 text-xs font-bold uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-all shadow-sm"
        >
          <img src="https://www.google.com/favicon.ico" alt="Google" className="w-4 h-4 grayscale" />
          Continue with Google
        </button>
        
        <div className="mt-16 pt-8 border-t border-editorial-border w-full">
          <p className="text-[9px] text-editorial-text/30 uppercase tracking-widest font-bold">
            Curated by Eternal Invitation • 2024
          </p>
        </div>
      </motion.div>
    </div>
  );
}
