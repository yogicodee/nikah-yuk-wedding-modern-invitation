import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { User } from 'firebase/auth';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { db } from '../lib/firebase';
import { doc, getDoc, setDoc, updateDoc, serverTimestamp, collection, addDoc } from 'firebase/firestore';
import { toast } from 'react-hot-toast';
import { 
  ArrowLeft, 
  Save, 
  MapPin, 
  Users, 
  Heart, 
  Music, 
  Layout, 
  Hash
} from 'lucide-react';
import { motion } from 'motion/react';
import { Invitation } from '../types';

const invitationSchema = z.object({
  groomName: z.string().min(2, 'Nama mempelai pria minimal 2 karakter'),
  brideName: z.string().min(2, 'Nama mempelai wanita minimal 2 karakter'),
  slug: z.string().min(3, 'Slug minimal 3 karakter').regex(/^[a-z0-9-]+$/, 'Hanya huruf kecil, angka, dan tanda hubung'),
  weddingDate: z.string().min(1, 'Tanggal pernikahan wajib diisi'),
  weddingLocation: z.string().min(5, 'Lokasi pernikahan minimal 5 karakter'),
  mapUrl: z.string().url('URL Map tidak valid').optional().or(z.literal('')),
  story: z.string().optional().or(z.literal('')),
  theme: z.string().min(1, 'Tema wajib dipilih'),
  musicUrl: z.string().optional().or(z.literal('')),
});

type InvitationFormData = z.infer<typeof invitationSchema>;

interface CreateInvitationProps {
  user: User;
  isEditing?: boolean;
}

export default function CreateInvitation({ user, isEditing }: CreateInvitationProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(isEditing);

  const { register, handleSubmit, formState: { errors }, setValue } = useForm<InvitationFormData>({
    resolver: zodResolver(invitationSchema),
    defaultValues: {
      theme: 'classic',
      story: '',
      mapUrl: '',
      musicUrl: ''
    }
  });

  useEffect(() => {
    if (isEditing && id) {
      const fetchInvitation = async () => {
        try {
          const docSnap = await getDoc(doc(db, 'invitations', id));
          if (docSnap.exists()) {
            const data = docSnap.data() as Invitation;
            // Map data to form
            setValue('groomName', data.groomName);
            setValue('brideName', data.brideName);
            setValue('slug', data.slug);
            setValue('weddingDate', data.weddingDate);
            setValue('weddingLocation', data.weddingLocation);
            setValue('mapUrl', data.mapUrl || '');
            setValue('story', data.story || '');
            setValue('theme', data.theme);
            setValue('musicUrl', data.musicUrl || '');
          }
        } catch (error) {
          console.error(error);
          toast.error('Gagal memuat data undangan');
        } finally {
          setFetchLoading(false);
        }
      };
      fetchInvitation();
    }
  }, [id, isEditing, setValue]);

  const onSubmit = async (data: InvitationFormData) => {
    setLoading(true);
    try {
      if (isEditing && id) {
        await updateDoc(doc(db, 'invitations', id), {
          ...data,
          updatedAt: serverTimestamp(),
        });
        toast.success('Undangan berhasil diperbarui');
      } else {
        // Simple slug check (optional, but good for UX)
        // For production, this should be more robust
        const invitationRef = collection(db, 'invitations');
        await addDoc(invitationRef, {
          ...data,
          ownerId: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        toast.success('Undangan berhasil dibuat');
      }
      navigate('/dashboard');
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || 'Gagal menyimpan undangan');
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return <div className="min-h-screen flex items-center justify-center">Memuat...</div>;
  }

  return (
    <div className="min-h-screen bg-editorial-bg text-editorial-text font-sans">
      <header className="bg-white border-b border-editorial-border sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-8 h-24 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link to="/dashboard" className="w-10 h-10 border border-editorial-border flex items-center justify-center hover:bg-editorial-bg transition-colors">
              <ArrowLeft className="w-4 h-4 text-editorial-text" />
            </Link>
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-editorial-accent mb-0.5 block">Editorial Studio</span>
              <h1 className="text-2xl font-display font-bold leading-none">
                {isEditing ? 'Modify Invitation' : 'Craft New Creation'}
              </h1>
            </div>
          </div>
          <button 
            onClick={handleSubmit(onSubmit)}
            disabled={loading}
            className="flex items-center gap-3 bg-editorial-text text-white px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-black transition-all disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {loading ? 'Processing...' : 'Save Draft'}
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-12">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-16">
          {/* Couple Info */}
          <section className="relative">
            <div className="flex flex-col mb-12">
              <span className="text-[10px] uppercase tracking-[0.5em] text-editorial-accent font-bold mb-4">Phase 01</span>
              <h2 className="text-4xl font-display font-bold italic mb-4">The Protagonists</h2>
              <div className="h-[1px] w-full bg-editorial-border"></div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-2">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-editorial-text/40">Groom's Name</label>
                <input 
                  {...register('groomName')}
                  className="w-full px-0 py-3 bg-transparent border-b border-editorial-border focus:border-editorial-accent outline-none transition-all font-serif-alt italic text-2xl placeholder:opacity-20"
                  placeholder="e.g. Julian Rossi"
                />
                {errors.groomName && <p className="mt-1 text-[10px] text-red-800 font-bold uppercase tracking-widest">{errors.groomName.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-editorial-text/40">Bride's Name</label>
                <input 
                  {...register('brideName')}
                  className="w-full px-0 py-3 bg-transparent border-b border-editorial-border focus:border-editorial-accent outline-none transition-all font-serif-alt italic text-2xl placeholder:opacity-20"
                  placeholder="e.g. Elena Vance"
                />
                {errors.brideName && <p className="mt-1 text-[10px] text-red-800 font-bold uppercase tracking-widest">{errors.brideName.message}</p>}
              </div>
            </div>
          </section>

          {/* Event Details */}
          <section>
            <div className="flex flex-col mb-12">
              <span className="text-[10px] uppercase tracking-[0.5em] text-editorial-accent font-bold mb-4">Phase 02</span>
              <h2 className="text-4xl font-display font-bold italic mb-4">The Occasion</h2>
              <div className="h-[1px] w-full bg-editorial-border"></div>
            </div>
            
            <div className="space-y-12">
              <div className="space-y-2">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-editorial-text/40">Ceremony Date</label>
                <input 
                  type="date"
                  {...register('weddingDate')}
                  className="w-full px-0 py-3 bg-transparent border-b border-editorial-border focus:border-editorial-accent outline-none transition-all font-sans text-xl uppercase tracking-widest"
                />
                {errors.weddingDate && <p className="mt-1 text-[10px] text-red-800 font-bold uppercase tracking-widest">{errors.weddingDate.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-editorial-text/40">Venue Narrative (Location)</label>
                <textarea 
                  {...register('weddingLocation')}
                  rows={2}
                  className="w-full px-0 py-3 bg-transparent border-b border-editorial-border focus:border-editorial-accent outline-none transition-all resize-none font-serif-alt italic text-xl placeholder:opacity-20"
                  placeholder="e.g. Villa d'Este, Lake Como, Italy"
                />
                {errors.weddingLocation && <p className="mt-1 text-[10px] text-red-800 font-bold uppercase tracking-widest">{errors.weddingLocation.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-editorial-text/40">Digital Coordinate (Google Maps URL)</label>
                <input 
                  {...register('mapUrl')}
                  className="w-full px-0 py-3 bg-transparent border-b border-editorial-border focus:border-editorial-accent outline-none transition-all font-sans text-sm opacity-60"
                  placeholder="https://goo.gl/maps/..."
                />
                {errors.mapUrl && <p className="mt-1 text-[10px] text-red-800 font-bold uppercase tracking-widest">{errors.mapUrl.message}</p>}
              </div>
            </div>
          </section>

          {/* Settings */}
          <section>
            <div className="flex flex-col mb-12">
              <span className="text-[10px] uppercase tracking-[0.5em] text-editorial-accent font-bold mb-4">Phase 03</span>
              <h2 className="text-4xl font-display font-bold italic mb-4">The Identity</h2>
              <div className="h-[1px] w-full bg-editorial-border"></div>
            </div>
            
            <div className="space-y-12">
              <div className="space-y-4">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-editorial-text/40">
                  Custom Identifier (Slug)
                </label>
                <div className="flex items-center border-b border-editorial-border">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-editorial-accent py-3 pr-4">
                    nikahyuk.studio/
                  </span>
                  <input 
                    {...register('slug')}
                    className="flex-1 px-0 py-3 bg-transparent outline-none transition-all font-sans font-bold text-sm tracking-widest"
                    placeholder="julian-elena"
                  />
                </div>
                {errors.slug && <p className="mt-1 text-[10px] text-red-800 font-bold uppercase tracking-widest">{errors.slug.message}</p>}
              </div>
              
              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-editorial-text/40">Aesthetic Preset</label>
                  <select 
                    {...register('theme')}
                    className="w-full px-0 py-4 bg-transparent border-b border-editorial-border focus:border-editorial-accent outline-none transition-all font-sans text-xs font-bold uppercase tracking-widest appearance-none cursor-pointer"
                  >
                    <option value="classic">Editorial Minimalist</option>
                    <option value="elegant">The Italian Gallery</option>
                    <option value="floral">Botanical Archive</option>
                    <option value="modern">Monochrome Brutalist</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-editorial-text/40">Auditory Atmosphere (Music URL)</label>
                  <input 
                    {...register('musicUrl')}
                    className="w-full px-0 py-4 bg-transparent border-b border-editorial-border focus:border-editorial-accent outline-none transition-all font-sans text-xs opacity-60"
                    placeholder="YouTube or SoundCloud URL"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Story */}
          <section>
            <div className="flex flex-col mb-12">
              <span className="text-[10px] uppercase tracking-[0.5em] text-editorial-accent font-bold mb-4">Phase 04</span>
              <h2 className="text-4xl font-display font-bold italic mb-4">The Chronicle</h2>
              <div className="h-[1px] w-full bg-editorial-border"></div>
            </div>
            
            <textarea 
              {...register('story')}
              rows={6}
              className="w-full px-0 py-3 bg-transparent border-b border-editorial-border focus:border-editorial-accent outline-none transition-all resize-none font-serif-alt italic text-xl placeholder:opacity-20 leading-relaxed"
              placeholder="Record the journey of your union here..."
            />
          </section>

          <div className="pt-20 pb-32 border-t border-editorial-border">
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-editorial-text text-white py-6 text-xs font-bold uppercase tracking-[0.5em] hover:bg-black transition-all shadow-2xl shadow-black/20 disabled:opacity-50"
            >
              {loading ? 'Archiving...' : (isEditing ? 'Update Archive' : 'Publish Collection')}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
