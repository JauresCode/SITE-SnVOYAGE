export function Destinations() {
  const cities = ["Los Angeles", "Toronto", "Marrakech", "Mykonos", "Riyadh"];

  return (
    <section id="global" className="bg-surface text-white py-32 px-10 md:px-20 border-t border-white/10">
      <div className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row gap-20">
        
        {/* Left: Stacked Cities */}
        <div className="flex-1">
          <h2 className="text-sm tracking-widest text-muted uppercase mb-12">Destinations Mondiales</h2>
          <div className="flex flex-col border-t border-white/10">
            {cities.map((city, idx) => (
              <div 
                key={idx} 
                className="py-8 border-b border-white/10 text-5xl md:text-7xl font-light tracking-wide hover:ml-6 hover:text-accent transition-all duration-500 cursor-pointer"
              >
                {city}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Stats & Manifesto */}
        <div className="flex-1 flex flex-col justify-end lg:pl-20 border-t lg:border-t-0 lg:border-l border-white/10 lg:pt-0 pt-20">
          <div className="mb-20">
            <h3 className="text-8xl md:text-[10rem] font-bold tracking-tight mb-4">5K+</h3>
            <p className="text-xl md:text-2xl tracking-widest uppercase text-muted">Vols organisés avec succès</p>
          </div>
          
          <div className="space-y-6">
            <p className="text-2xl md:text-3xl font-light leading-snug">
              Chaque vol est un chef-d'œuvre de précision. 
              Nous opérons exclusivement selon votre emploi du temps, créant un sanctuaire sur mesure au-dessus des nuages.
            </p>
            <p className="text-muted text-lg font-light max-w-md">
              De la réservation initiale aux arrivées internationales, SN Voyage offre une expérience d'aviation privée fluide et transcendante.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
