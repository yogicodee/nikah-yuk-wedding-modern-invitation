import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, query, where, getDocs, addDoc, serverTimestamp, onSnapshot, orderBy } from 'firebase/firestore';
import { Invitation, RSVP } from '../types';
import { 
  Heart, 
  MapPin, 
  Music, 
  Calendar, 
  Clock, 
  ChevronDown, 
  Volume2, 
  VolumeX,
  MessageSquare,
  Users
} from 'lucide-react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { format } from 'date-fns';
import { id as localeId } from 'date-fns/locale';
import { toast } from 'react-hot-toast';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function PublicInvitation() {
  const { slug } = useParams();
  const [invitation, setInvitation] = useState<Invitation | null>(null);
  const [rsvps, setRsvps] = useState<RSVP[]>([]);
  const [loading, setLoading] = useState(true);
  const [invitationError, setInvitationError] = useState(false);
  
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpAttending, setRsvpAttending] = useState(true);
  const [rsvpCount, setRsvpCount] = useState(1);
  const [rsvpMessage, setRsvpMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!slug) return;

    const fetchInvitation = async () => {
      try {
        const q = query(collection(db, 'invitations'), where('slug', '==', slug));
        const querySnapshot = await getDocs(q);
        
        if (!querySnapshot.empty) {
          const doc = querySnapshot.docs[0];
          const data = { id: doc.id, ...doc.data() } as Invitation;
          setInvitation(data);
          
          // Fetch RSVPs
          const rsvpQ = query(
            collection(db, `invitations/${doc.id}/rsvps`), 
            orderBy('createdAt', 'desc')
          );
          onSnapshot(rsvpQ, (snapshot) => {
            setRsvps(snapshot.docs.map(d => ({ id: d.id, ...d.data() })) as RSVP[]);
          });
        } else {
          setInvitationError(true);
        }
      } catch (err) {
        console.error(err);
        setInvitationError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchInvitation();
  }, [slug]);

  const handleRSVPSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!invitation) return;
    setSubmitting(true);
    
    try {
      const path = `invitations/${invitation.id}/rsvps`;
      await addDoc(collection(db, path), {
        name: rsvpName,
        isAttending: rsvpAttending,
        guestCount: rsvpCount,
        message: rsvpMessage,
        createdAt: serverTimestamp(),
      });
      toast.success('Terima kasih atas konfirmasinya!');
      setRsvpName('');
      setRsvpMessage('');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `invitations/${invitation.id}/rsvps`);
    } finally {
      setSubmitting(false);
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleOpen = () => {
    setIsOpen(true);
    // Play music on open if URL exists
    if (invitation?.musicUrl && audioRef.current) {
      audioRef.current.play().catch(e => console.log("Autoplay blocked", e));
      setIsPlaying(true);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <Heart className="w-12 h-12 text-primary-500 animate-pulse" />
      </div>
    );
  }

  if (invitationError || !invitation) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-4 text-center">
        <h1 className="text-4xl font-display font-bold mb-4">Ups!</h1>
        <p className="text-slate-500 mb-8">Undangan yang Anda cari tidak ditemukan.</p>
        <a href="/" className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold">Kembali ke Beranda</a>
      </div>
    );
  }

  const { scrollYProgress } = useScroll();
  const themeStyles = {
    classic: "bg-[#faf9f6] text-slate-800",
    elegant: "bg-white text-slate-900 border-yellow-200",
    floral: "bg-rose-50 text-rose-900",
    modern: "bg-slate-900 text-slate-100",
  }[invitation.theme as 'classic' | 'elegant' | 'floral' | 'modern'] || "bg-white text-slate-800";

  return (
    <div className={cn("min-h-screen relative selection:bg-primary-100", themeStyles)}>
      <AnimatePresence>
        {!isOpen && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -100 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white p-6 overflow-hidden"
          >
            <div className="absolute inset-0 bg-cover bg-center opacity-10 grayscale scale-110 blur-sm" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1541250848049-b4f7141dca3f?q=80&w=2000&auto=format&fit=crop')" }}></div>
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="relative z-10 text-center"
            >
              <p className="text-sm uppercase tracking-[0.3em] font-sans font-medium text-slate-400 mb-6">Undangan Pernikahan</p>
              <h1 className="text-5xl md:text-7xl font-display font-bold mb-4 italic text-slate-900">
                {invitation.groomName} & {invitation.brideName}
              </h1>
              <p className="text-lg text-slate-500 mb-12 font-outfit uppercase tracking-widest">
                {format(new Date(invitation.weddingDate), 'EEEE, dd MMMM yyyy', { locale: localeId })}
              </p>
              
              <button 
                onClick={handleOpen}
                className="group relative inline-flex items-center justify-center bg-slate-900 text-white px-10 py-4 rounded-full font-bold text-lg overflow-hidden transition-all hover:pr-14"
              >
                <span className="relative z-10">Buka Undangan</span>
                <ChevronDown className="w-5 h-5 absolute right-6 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-2 transition-all" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className={cn("transition-all duration-1000", !isOpen ? "blur-xl" : "blur-0")}>
        {/* Floating Music Button */}
        {invitation.musicUrl && (
          <>
            <audio ref={audioRef} loop src={invitation.musicUrl}></audio>
            <button 
              onClick={toggleMusic}
              className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-white/5 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center border border-white/20 text-current hover:scale-110 transition-transform"
            >
              {isPlaying ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </button>
          </>
        )}

        {/* Hero Section */}
        <section className="h-screen flex flex-col items-center justify-center relative px-6 text-center border-b border-current/10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-px h-24 bg-current/20 mb-8 mx-auto"></div>
            <p className="font-outfit uppercase tracking-[0.4em] text-sm opacity-60 mb-8">Mempempelai Pria & Wanita</p>
            <h2 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold leading-tight mb-8">
              {invitation.groomName} <br /> 
              <span className="text-primary-500">&</span> <br /> 
              {invitation.brideName}
            </h2>
            <div className="w-px h-24 bg-current/20 mt-8 mx-auto"></div>
          </motion.div>
        </section>

        {/* Details Section */}
        <section className="py-32 px-6">
          <div className="max-w-3xl mx-auto space-y-24">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-center"
            >
              <Heart className="w-10 h-10 text-primary-500 mx-auto mb-8 fill-primary-500/10" />
              <p className="text-xl md:text-2xl leading-relaxed italic font-display">
                "{invitation.story || "Kami mengundang Anda untuk bergabung merayakan hari bahagia persatuan cinta kami."}"
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12">
              <motion.div 
                whileInView={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: -20 }}
                className="bg-current/5 p-12 rounded-[3rem] border border-current/10 flex flex-col items-center text-center"
              >
                <Calendar className="w-8 h-8 mb-6 opacity-60" />
                <h3 className="text-2xl font-display font-bold mb-2">Tanggal</h3>
                <p className="font-outfit uppercase tracking-widest text-sm opacity-60">
                   {format(new Date(invitation.weddingDate), 'dd MMMM yyyy', { locale: localeId })}
                </p>
              </motion.div>

              <motion.div 
                whileInView={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: 20 }}
                className="bg-current/5 p-12 rounded-[3rem] border border-current/10 flex flex-col items-center text-center"
              >
                <Clock className="w-8 h-8 mb-6 opacity-60" />
                <h3 className="text-2xl font-display font-bold mb-2">Waktu</h3>
                <p className="font-outfit uppercase tracking-widest text-sm opacity-60">09:00 - Selesai</p>
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-current/5 p-12 rounded-[3rem] border border-current/10 text-center"
            >
              <MapPin className="w-8 h-8 mb-6 mx-auto opacity-60" />
              <h3 className="text-2xl font-display font-bold mb-4">Lokasi</h3>
              <p className="text-lg opacity-60 max-w-sm mx-auto mb-8">
                {invitation.weddingLocation}
              </p>
              {invitation.mapUrl && (
                <a 
                  href={invitation.mapUrl} 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-current text-white px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform"
                >
                  Buka Peta
                </a>
              )}
            </motion.div>
          </div>
        </section>

        {/* RSVP Section */}
        <section className="py-32 bg-current/5 px-6">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold mb-4 italic">Buku Tamu</h2>
              <p className="opacity-60 space-x-2">Berikan doa dan konfirmasi kehadiran Anda.</p>
            </div>

            <form onSubmit={handleRSVPSubmit} className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl shadow-black/5 text-slate-800 space-y-6">
              <div>
                <label className="block text-sm font-bold uppercase tracking-widest mb-2">Nama Lengkap</label>
                <input 
                  required
                  value={rsvpName}
                  onChange={e => setRsvpName(e.target.value)}
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                  placeholder="Masukkan nama Anda"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold uppercase tracking-widest mb-2">Kehadiran</label>
                  <select 
                    value={rsvpAttending ? 'yes' : 'no'}
                    onChange={e => setRsvpAttending(e.target.value === 'yes')}
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none"
                  >
                    <option value="yes">Hadir</option>
                    <option value="no">Tidak Hadir</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold uppercase tracking-widest mb-2">Jumlah Tamu</label>
                  <input 
                    type="number"
                    min="1"
                    max="10"
                    value={rsvpCount}
                    onChange={e => setRsvpCount(parseInt(e.target.value))}
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold uppercase tracking-widest mb-2">Pesan & Doa</label>
                <textarea 
                  rows={4}
                  value={rsvpMessage}
                  onChange={e => setRsvpMessage(e.target.value)}
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl resize-none outline-none"
                  placeholder="Berikan doa terbaik Anda..."
                />
              </div>

              <button 
                type="submit"
                disabled={submitting}
                className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all shadow-xl shadow-black/10 disabled:opacity-50"
              >
                {submitting ? 'Mengirim...' : 'Kirim Konfirmasi'}
              </button>
            </form>

            {/* RSVP List viewable by public? Usually yes for social proof */}
            <div className="mt-20 space-y-6">
              <div className="flex items-center gap-3 mb-8 justify-center">
                <Users className="w-5 h-5 opacity-40" />
                <span className="font-bold opacity-40 uppercase tracking-widest text-sm">{rsvps.length} Konfirmasi Kehadiran</span>
              </div>
              
              <div className="max-h-[400px] overflow-y-auto pr-2 space-y-4">
                {rsvps.map((rsvp, i) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    key={i} 
                    className="bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-current/10"
                  >
                    <div className="flex items-center justify-between mb-2">
                       <p className="font-bold text-slate-800">{rsvp.name}</p>
                       <span className={cn(
                         "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider",
                         rsvp.isAttending ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                       )}>
                         {rsvp.isAttending ? 'Hadir' : 'Absen'}
                       </span>
                    </div>
                    {rsvp.message && <p className="text-sm opacity-60 italic">"{rsvp.message}"</p>}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-20 px-6 text-center opacity-40">
          <div className="w-12 h-12 bg-current/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="w-6 h-6" />
          </div>
          <p className="font-display text-2xl font-bold mb-2">{invitation.groomName} & {invitation.brideName}</p>
          <p className="text-sm uppercase tracking-widest">Sampai Jumpa di Hari Bahagia Kami</p>
          <div className="mt-12 text-[10px] uppercase tracking-[0.4em]">
            Made with NikahYuk
          </div>
        </footer>
      </main>
    </div>
  );
}
