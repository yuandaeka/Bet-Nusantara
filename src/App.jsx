import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Activity, BatteryCharging, Lightbulb, ArrowRight, Globe, CheckCircle } from 'lucide-react';
// Pastikan logo tetap diimpor
import logoImg from './assets/betnusantara.png'; 

// --- ANIMASI VARIANTS (Gaya Slide Up ala LogicEra) ---
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const staggerContainer = {
  visible: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

// --- KOMPONEN UBIN INTERAKTIF (Versi Light Mode) ---
const InteractiveTile = ({ addEnergy }) => {
  const [isLit, setIsLit] = useState(false);

  const handleInteraction = () => {
    setIsLit(true);
    addEnergy();
    setTimeout(() => setIsLit(false), 500);
  };

  return (
    <motion.div
      className={`w-full h-20 sm:h-24 border rounded-xl cursor-pointer relative overflow-hidden transition-all duration-300 ${
        isLit 
          ? 'bg-brand-action shadow-[0_0_20px_rgba(245,158,11,0.6)] border-brand-action transform scale-95' 
          : 'bg-white border-slate-200 hover:border-brand-accent hover:shadow-md'
      }`}
      onMouseEnter={handleInteraction}
      onClick={handleInteraction}
    >
      {/* Pattern Halus */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/circuit-board.png')]"></div>
      
      {isLit && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <Zap className="text-white w-8 h-8 fill-current" />
        </motion.div>
      )}
    </motion.div>
  );
};

function App() {
  const [energy, setEnergy] = useState(0);
  const addEnergy = () => setEnergy(prev => prev + Math.floor(Math.random() * 5) + 1);

  return (
    <div className="min-h-screen font-sans text-brand-blue bg-brand-bg overflow-x-hidden">
      
      {/* NAVBAR (Clean White Style) */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
              <img src={logoImg} alt="Logo" className="h-10 w-auto object-contain" />
              <span className="font-bold text-xl tracking-tight text-brand-blue hidden sm:block">BET <span className="text-brand-action">Nusantara</span></span>
            </div>
            <div className="hidden md:flex items-center space-x-8 text-sm font-semibold text-slate-600">
              <a href="#home" className="hover:text-brand-action transition-colors">Beranda</a>
              <a href="#about" className="hover:text-brand-action transition-colors">Tentang</a>
              <a href="#tech" className="hover:text-brand-action transition-colors">Teknologi</a>
              <button className="bg-brand-action hover:bg-amber-600 text-white px-6 py-2.5 rounded-full transition-all shadow-lg shadow-amber-500/30 font-bold">
                Dukung Inovasi
              </button>
            </div>
          </div>
        </div>
      </nav>

     {/* HERO SECTION (Smart City Background) */}
      <section id="home" className="relative pt-32 pb-24 px-4 overflow-hidden min-h-screen flex items-center">
        
        {/* BACKGROUND IMAGE SMART CITY */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?q=80&w=2070&auto=format&fit=crop" 
            alt="Smart City Background" 
            className="w-full h-full object-cover opacity-100" // Opacity gambar sedikit dinaikkan
          />
          
          {/* REVISI OVERLAY: Dibuat jauh lebih tipis (Transparent) */}
          {/* Sebelumnya: from-white via-white/90 to-white/40 (Terlalu Tebal) */}
          {/* Sekarang: from-white/90 via-white/40 to-transparent (Lebih Bening) */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/100 via-white/30 to-transparent"></div>
          
          {/* Overlay tambahan sangat tipis di seluruh layar agar teks tetap aman */}
          <div className="absolute inset-0 bg-white/20"></div>
        </div>

        {/* Decorative Blobs (Gaya LogicEra) */}
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-blue-400/10 rounded-full blur-3xl -z-10 animate-pulse"></div>

        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-left"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100/80 backdrop-blur-sm text-brand-accent text-xs font-bold mb-6 uppercase tracking-wider border border-white/50">
              <span className="w-2 h-2 bg-brand-action rounded-full"></span>
              Smart City Solution
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-5xl sm:text-7xl font-extrabold mb-6 leading-tight text-brand-blue drop-shadow-sm">
              Energi Bersih dari <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-blue-600">
                Langkah Kaki Kita.
              </span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-slate-700 text-lg mb-10 leading-relaxed max-w-lg font-medium drop-shadow-sm">
              Transformasi trotoar kota menjadi pembangkit listrik mandiri. 
              Solusi cerdas untuk ketahanan energi masa depan Indonesia.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex gap-4">
              <a href="#about" className="bg-brand-blue text-white px-8 py-4 rounded-full font-bold hover:bg-slate-800 transition shadow-xl shadow-slate-900/10 flex items-center gap-2">
                Pelajari Lebih Lanjut <ArrowRight size={20}/>
              </a>
            </motion.div>
          </motion.div>

          {/* INTERACTIVE DEMO CARD (Clean Look) */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white/70 backdrop-blur-md border border-white/50 p-8 rounded-[2rem] shadow-2xl relative"
          >
            <div className="flex justify-between items-end mb-8">
              <div>
                <p className="text-slate-600 text-sm font-semibold uppercase tracking-wide">Status Energi</p>
                <p className="text-4xl font-mono font-bold text-brand-blue flex items-baseline gap-2">
                  {energy} <span className="text-lg text-brand-action">Joules</span>
                </p>
              </div>
              <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Sistem Aktif
              </div>
            </div>
            
            {/* Grid Ubin */}
            <div className="grid grid-cols-4 gap-3">
              {[...Array(12)].map((_, i) => (
                <InteractiveTile key={i} addEnergy={addEnergy} />
              ))}
            </div>
            
            <p className="text-center text-slate-500 text-xs mt-6">
              *Klik ubin di atas untuk simulasi panen energi
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION: TENTANG (Clean Layout) */}
      <section id="about" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 text-brand-blue">Inovasi untuk Nusantara</h2>
            <div className="h-1.5 w-24 bg-brand-action mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Card 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-slate-50 p-10 rounded-[2rem] hover:shadow-xl transition-all duration-300 border border-slate-100 group"
            >
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-md text-brand-action group-hover:scale-110 transition-transform">
                <Lightbulb size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-brand-blue">Tentang BET Nusantara</h3>
              <p className="text-slate-600 leading-relaxed">
                Inovasi ubin pintar yang memanen energi dari aktivitas manusia. Dirancang khusus untuk mengatasi tantangan energi di daerah perkotaan padat penduduk dan area publik di Indonesia.
              </p>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-slate-50 p-10 rounded-[2rem] hover:shadow-xl transition-all duration-300 border border-slate-100 group"
            >
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-md text-blue-600 group-hover:scale-110 transition-transform">
                <Globe size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-brand-blue">Misi Keberlanjutan</h3>
              <p className="text-slate-600 leading-relaxed">
                Mengurangi ketergantungan pada energi fosil dengan memanfaatkan sumber energi mikro yang terbuang. Mewujudkan konsep <strong>Smart & Green City</strong> yang sesungguhnya.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TECH SECTION (Blue Background Gradient) */}
      <section id="tech" className="py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* Background Decorative */}
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-brand-action/20 rounded-full blur-[100px]"></div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-brand-action font-bold tracking-wider text-sm uppercase">Teknologi Canggih</span>
              <h2 className="text-4xl font-extrabold mt-2">Sistem 3 Tahap</h2>
            </div>
            <p className="text-slate-400 max-w-md">
              Integrasi material piezoelektrik dengan manajemen daya pintar untuk efisiensi tinggi.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Input Mekanik", desc: "Menangkap tekanan langkah kaki.", icon: <Activity className="text-brand-action"/> },
              { title: "Konversi Energi", desc: "Piezoelektrik mengubah gerak jadi listrik.", icon: <Zap className="text-blue-400"/> },
              { title: "Smart Storage", desc: "Penyimpanan baterai & IoT monitoring.", icon: <BatteryCharging className="text-green-400"/> },
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors"
              >
                <div className="mb-6 bg-white/10 w-14 h-14 rounded-2xl flex items-center justify-center">
                  {React.cloneElement(item.icon, { size: 28 })}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white py-16 border-t border-slate-200 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-brand-blue">Siap Menerapkan Smart City?</h2>
          <div className="flex justify-center gap-4">
              <button className="bg-brand-blue text-white px-8 py-3 rounded-full font-bold hover:bg-slate-800 transition shadow-lg">
                  Hubungi Kami
              </button>
          </div>
          <p className="mt-12 text-slate-500 text-sm">
            © 2026 BET Nusantara. All Rights Reserved. <br/>
            Surakarta, Indonesia.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;