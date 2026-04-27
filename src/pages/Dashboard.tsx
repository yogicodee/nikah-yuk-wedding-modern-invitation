import { useMemo, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { User, signOut } from 'firebase/auth';
import { 
  Plus, 
  Settings, 
  LogOut, 
  Eye, 
  Trash2, 
  Edit3, 
  Gift, 
  MessageSquare,
  Users
} from 'lucide-react';
import { collection, query, where, onSnapshot, doc, deleteDoc } from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { Invitation } from '../types';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'motion/react';
import { format } from 'date-fns';
import { id as localeId } from 'date-fns/locale';

interface DashboardProps {
  user: User;
}

export default function Dashboard({ user }: DashboardProps) {
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, 'invitations'),
      where('ownerId', '==', user.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Invitation[];
      setInvitations(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user.uid]);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Apakah Anda yakin ingin menghapus undangan ini?')) return;
    
    try {
      await deleteDoc(doc(db, 'invitations', id));
      toast.success('Undangan berhasil dihapus');
    } catch (error) {
      console.error(error);
      toast.error('Gagal menghapus undangan');
    }
  };

  return (
    <div className="min-h-screen bg-editorial-bg text-editorial-text flex flex-col lg:flex-row font-sans">
      {/* Sidebar - Desktop */}
      <aside className="w-full lg:w-72 bg-white border-r border-editorial-border p-8 flex flex-col shrink-0">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-8 h-8 bg-editorial-text text-white flex items-center justify-center font-serif-alt italic text-xl">N</div>
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase">NikahYuk <span className="text-editorial-accent">Studio</span></span>
        </div>

        <nav className="flex-1 space-y-4">
          <Link 
            to="/dashboard" 
            className="flex items-center gap-3 px-4 py-3 bg-editorial-bg border border-editorial-border text-editorial-text text-xs font-bold uppercase tracking-widest transition-all"
          >
            <Settings className="w-4 h-4" />
            Control Center
          </Link>
          <Link 
            to="/create" 
            className="flex items-center gap-3 px-4 py-3 text-editorial-text/50 hover:bg-editorial-bg text-xs font-bold uppercase tracking-widest transition-all"
          >
            <Plus className="w-4 h-4" />
            New Creation
          </Link>
        </nav>

        <div className="mt-10 pt-10 border-t border-editorial-border italic">
          <div className="flex items-center gap-4 mb-8">
            <img src={user.photoURL || ''} alt="" className="w-10 h-10 bg-editorial-canvas grayscale rounded-sm" />
            <div className="overflow-hidden">
              <p className="text-[10px] font-bold uppercase tracking-widest truncate">{user.displayName}</p>
              <p className="text-[9px] text-editorial-text/40 truncate italic">{user.email}</p>
            </div>
          </div>
          <button 
            onClick={() => signOut(auth)}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-800 hover:bg-red-50 text-xs font-bold uppercase tracking-widest transition-all"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 lg:p-14">
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16 pb-8 border-b border-editorial-border">
          <div>
            <span className="text-[10px] uppercase tracking-[0.5em] text-editorial-accent font-bold mb-4 block">Archives</span>
            <h1 className="text-5xl font-display font-bold leading-none">Your Collections</h1>
          </div>
          <Link 
            to="/create" 
            className="bg-editorial-text text-white px-10 py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-black transition-all shadow-xl shadow-black/10"
          >
            New Invitation
          </Link>
        </header>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white aspect-[3/4] animate-pulse border border-editorial-border"></div>
            ))}
          </div>
        ) : invitations.length > 0 ? (
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-10">
            <AnimatePresence>
              {invitations.map((inv) => (
                <motion.div
                  key={inv.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white flex flex-col group border border-editorial-border shadow-sm hover:shadow-2xl transition-all duration-500"
                >
                  <div className="aspect-[4/5] bg-editorial-canvas relative overflow-hidden">
                    <div className="absolute inset-4 border border-white/50 flex flex-col items-center justify-center p-8 text-center bg-white/10 backdrop-blur-sm">
                       <p className="text-[9px] uppercase tracking-[0.4em] text-editorial-accent font-bold mb-6">Wedding Of</p>
                       <h3 className="text-3xl font-serif-alt italic mb-2">{inv.groomName}</h3>
                       <p className="text-sm font-serif-alt italic text-editorial-accent">&</p>
                       <h3 className="text-3xl font-serif-alt italic mb-6">{inv.brideName}</h3>
                       <div className="h-[1px] w-8 bg-editorial-accent mb-4"></div>
                       <p className="text-[9px] uppercase tracking-widest font-bold opacity-60">
                         {format(new Date(inv.weddingDate), 'MMMM d, yyyy')}
                       </p>
                    </div>
                  </div>
                  
                  <div className="p-8 border-t border-editorial-border">
                    <div className="flex items-center justify-between gap-4 mb-8">
                       <div className="flex gap-4">
                         <div className="flex flex-col">
                           <span className="text-[8px] uppercase tracking-widest font-bold opacity-40 mb-1">Guests</span>
                           <span className="text-sm font-serif-alt italic">0 Confirmed</span>
                         </div>
                       </div>
                       <Link 
                          to={`/invitation/${inv.slug}`} 
                          target="_blank"
                          className="w-10 h-10 border border-editorial-border flex items-center justify-center hover:bg-editorial-bg transition-colors"
                        >
                          <Eye className="w-4 h-4 opacity-40 hover:opacity-100" />
                        </Link>
                    </div>

                    <div className="flex items-center gap-3">
                      <Link 
                        to={`/edit/${inv.id}`}
                        className="flex-1 bg-editorial-text text-white py-3 text-[10px] font-bold uppercase tracking-widest text-center hover:bg-black transition-all"
                      >
                        Edit Design
                      </Link>
                      <button 
                        onClick={() => handleDelete(inv.id)}
                        className="w-11 h-11 border border-editorial-border text-red-800 flex items-center justify-center hover:bg-red-50 transition-all font-bold"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="bg-white border border-editorial-border py-32 flex flex-col items-center justify-center text-center px-6">
            <Gift className="w-12 h-12 text-editorial-accent/20 mb-8" />
            <h3 className="text-3xl font-display font-bold mb-4 italic">No Archives Found</h3>
            <p className="text-editorial-text/50 mb-10 max-w-sm font-sans font-light">Your history is a blank canvas. Let's create an unforgettable editorial experience together.</p>
            <Link 
              to="/create" 
              className="bg-editorial-text text-white px-12 py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-black transition-all"
            >
              Start Creating
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
