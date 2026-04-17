import Link from "next/link";

export function GlobeFooter() {
  return (
    <footer className="relative h-screen w-full flex flex-col justify-between overflow-hidden bg-background border-t border-white/5">
      {/* Video Background */}
      <video 
        src="/globe-loop.mp4" 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="absolute inset-0 w-full h-full object-cover opacity-40 z-0 pointer-events-none mix-blend-screen" 
      />

      {/* Background Text */}
      <div className="absolute inset-0 flex items-center justify-center -z-0 pointer-events-none">
        <h1 className="text-[15vw] font-bold text-white/5 tracking-[0.2em] uppercase select-none">
          MONDIAL
        </h1>
      </div>

      {/* Top Header Placeholder */}
      <div className="z-10 p-10 flex justify-between">
        <span className="text-sm tracking-widest uppercase text-muted">Rejoignez l'élite</span>
      </div>

      {/* Middle Center Call to Action */}
      <div className="z-10 flex flex-col items-center justify-center">
        <Link href="?booking=true" scroll={false} className="inline-block px-10 py-5 bg-white text-black rounded-full text-lg font-bold tracking-widest uppercase hover:scale-105 transition-transform duration-500 shadow-[0_0_40px_rgba(255,255,255,0.3)]">
          Réserver un vol
        </Link>
      </div>

      {/* Footer Bottom Setup */}
      <div className="z-10 p-10 flex flex-col md:flex-row justify-between items-end md:items-center gap-8">
        <div className="flex flex-col gap-2">
          <a href="mailto:adjobijeanjaures12@gmail.com" className="text-2xl hover:text-muted transition-colors font-light">adjobijeanjaures12@gmail.com</a>
          <a href="tel:+2250103807207" className="text-2xl hover:text-muted transition-colors font-light">+225 01 03 80 72 07</a>
        </div>
        
        <div className="flex gap-8 text-sm tracking-widest uppercase text-muted">
          <Link href="#" className="hover:text-white transition-colors">Politique de confidentialité</Link>
          <Link href="#" className="hover:text-white transition-colors">Conditions d'utilisation</Link>
          <span>&copy; {new Date().getFullYear()} SN Voyage</span>
        </div>
      </div>
    </footer>
  );
}
