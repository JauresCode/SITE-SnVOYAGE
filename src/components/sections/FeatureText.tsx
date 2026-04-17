"use client";

import { motion } from "framer-motion";

const features = [
  {
    title: "Accès direct aux voyages privés",
    description: "Évitez la congestion et les retards des vols commerciaux. Arrivez sans effort à votre terminal privé et décollez en quelques minutes."
  },
  {
    title: "Votre liberté de profiter de la vie",
    description: "Récupérez votre bien le plus précieux : le temps. Nous nous occupons de chaque détail pour que vous puissiez vous concentrer sur ce qui compte vraiment."
  },
  {
    title: "Précision et Excellence",
    description: "Des normes de sécurité intransigeantes associées à une attention méticuleuse aux détails, garantissant une tranquillité d'esprit pour chaque voyage."
  },
  {
    title: "Portée mondiale, touche personnelle",
    description: "Accédez à n'importe quel coin du globe avec un service adapté avec soin à vos préférences personnelles."
  }
];

export function FeatureText() {
  return (
    <section id="advantages" className="h-auto py-32 px-10 bg-background text-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-24">
        {features.map((feature, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="flex flex-col gap-4"
          >
            <h3 className="text-3xl font-light tracking-wide">
              {feature.title}
            </h3>
            <p className="text-muted leading-relaxed font-light text-lg">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
