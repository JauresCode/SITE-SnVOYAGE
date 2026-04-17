"use client";

import { useEffect, useRef, useState, Suspense } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { submitBooking } from "@/actions/booking";

function BookingModalContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const isOpen = searchParams.get("booking") === "true";
  
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const close = () => {
    setStatus("idle");
    const newParams = new URLSearchParams(searchParams.toString());
    newParams.delete("booking");
    router.replace(`${pathname}?${newParams.toString()}`, { scroll: false });
  };

  if (!isOpen) return null;

  async function action(formData: FormData) {
    setStatus("loading");
    const result = await submitBooking(formData);
    if (result.success) {
      setStatus("success");
    } else {
      setStatus("error");
    }
  }

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
      >
        <div className="absolute inset-0 z-0" onClick={close} />
        
        <motion.div 
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 20 }}
          className="relative z-10 w-full max-w-lg bg-surface border border-white/10 p-10 shadow-2xl rounded-2xl"
        >
          <button 
            onClick={close}
            className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
          >
            ✕
          </button>

          {status === "success" ? (
            <div className="text-center py-10">
              <h2 className="text-3xl font-bold tracking-widest text-white uppercase mb-4">Succès</h2>
              <p className="text-muted text-lg">Votre demande de réservation a été envoyée. Notre équipe vous contactera très prochainement.</p>
              <button 
                onClick={close}
                className="mt-8 px-8 py-3 bg-white text-black font-bold uppercase tracking-widest rounded-full hover:scale-105 transition-transform"
              >
                Fermer
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-3xl font-bold tracking-widest text-white uppercase mb-2">Réserver un vol</h2>
              <p className="text-muted mb-8">Remplissez vos détails pour obtenir un devis personnalisé.</p>

              {status === "error" && (
                <div className="mb-6 p-4 bg-red-900/50 text-red-200 border border-red-500/50 rounded-lg">
                  Une erreur est survenue lors de l'envoi. Veuillez réessayer.
                </div>
              )}

              <form action={action} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm text-white/60 mb-2">Nom Complet</label>
                  <input id="name" placeholder="Votre nom" required name="name" type="text" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/40 transition-colors" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm text-white/60 mb-2">Email</label>
                    <input id="email" placeholder="votre@email.com" required name="email" type="email" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/40 transition-colors" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm text-white/60 mb-2">Téléphone</label>
                    <input id="phone" placeholder="+225..." required name="phone" type="tel" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/40 transition-colors" />
                  </div>
                </div>

                <div>
                  <label htmlFor="destination" className="block text-sm text-white/60 mb-2">Destination Souhaitée</label>
                  <input id="destination" placeholder="Paris, Dubaï..." required name="destination" type="text" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/40 transition-colors" />
                </div>

                <div className="pt-4">
                  <button 
                    disabled={status === "loading"}
                    type="submit" 
                    className="w-full px-8 py-4 bg-white text-black font-bold uppercase tracking-widest rounded-xl hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:hover:scale-100"
                  >
                    {status === "loading" ? "Envoi..." : "Envoyer la demande"}
                  </button>
                </div>
              </form>
            </>
          )}

        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export function BookingModal() {
  return (
    <Suspense fallback={null}>
      <BookingModalContent />
    </Suspense>
  );
}
