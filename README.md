<div align="center">
  <img width="1200" alt="NikahYuk Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
  
  # 💍 NikahYuk Studio
  ### *The Art of Digital Celebration & Editorial Wedding Invitations*
  
  [![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
  [![React](https://img.shields.io/badge/React-19.x-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![Firebase](https://img.shields.io/badge/Firebase-Auth/Firestore-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
</div>

---

## ✨ Tentang NikahYuk

**NikahYuk** adalah platform pembuat undangan pernikahan digital dengan estetika *Editorial* yang mewah. Berbeda dengan undangan digital biasa, NikahYuk fokus pada tipografi yang kuat, tata letak yang bersih (clean layout), dan pengalaman pengguna yang emosional.

### 🌟 Fitur Utama

- **Editorial Aesthetic Builder**: Antarmuka pembuatan undangan yang intuitif dengan estetika majalah high-end.
- **Dynamic Themes**: Pilih dari berbagai tema mulai dari *Editorial Minimalist* hingga *Monochrome Brutalist*.
- **RSVP Management**: Kelola kehadiran tamu secara real-time langsung dari dashboard pribadi Anda.
- **Auditory Experience**: Integrasi musik latar yang menambah suasana romantis saat undangan dibuka.
- **Slug Kustom**: Buat link undangan yang personal (contoh: `nikahyuk.studio/julian-elena`).
- **Responsive Design**: Tampilan yang sempurna di perangkat seluler maupun desktop.

---

## 🚀 Teknologi yang Digunakan

- **Frontend**: React 19, Vite, Tailwind CSS (v4)
- **Animasi**: Motion (framer-motion) untuk transisi yang smooth.
- **Backend & Database**: Firebase Authentication & Cloud Firestore.
- **Icons**: Lucide React.
- **Date Handling**: date-fns.

---

## 🛠️ Instalasi Lokal

**Prasyarat:** Node.js (v18+)

1. **Clone Proyek:**
   ```bash
   git clone <repository-url>
   cd nikahyuk-studio
   ```

2. **Instal Dependensi:**
   ```bash
   npm install
   ```

3. **Konfigurasi Environment:**
   Buat file `.env.local` dan tambahkan kunci API Anda:
   ```env
   GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
   ```

4. **Jalankan Aplikasi:**
   ```bash
   npm run dev
   ```

---

## 📂 Struktur Proyek

```
/src
  /components  - Komponen UI yang dapat digunakan kembali
  /lib         - Konfigurasi Firebase dan utilitas
  /pages       - Halaman utama (Home, Login, Dashboard, Create, Invitation)
  /types.ts    - Definisi TypeScript interface
/firestore.rules - Aturan keamanan database
```

---

## 🔒 Keamanan Data

Aplikasi ini dilengkapi dengan **Firebase Security Rules** yang ketat:
- Hanya pemilik undangan yang dapat mengubah atau menghapus datanya.
- RSVP dapat dikirim secara publik namun hanya dapat dilihat oleh pemilik undangan.
- Validasi data di sisi server untuk mencegah "shadow updates" atau data yang korup.

---

<div align="center">
  <p>Dibuat dengan ❤️ untuk momen bahagia Anda.</p>
  <p>© 2026 NikahYuk Studio • Eternal Invitation</p>
</div>
