import { useState } from 'react';
import { Package, Target, Award, MapPin, Star, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';


// Particules ultra subtiles et premium
const ParticlesBackground = () => {
  const particles = Array.from({ length: 30 });
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-gradient-to-r from-[#f44d0b]/20 to-transparent rounded-full blur-md"
          initial={{ x: Math.random() * window.innerWidth, y: window.innerHeight + 50 }}
          animate={{ y: [-100, -window.innerHeight] }}
          transition={{
            duration: Math.random() * 25 + 30,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 10,
          }}
        />
      ))}
      {particles.slice(0, 15).map((_, i) => (
        <motion.div
          key={`blue-${i}`}
          className="absolute w-1.5 h-1.5 bg-[#246475]/15 rounded-full blur-md"
          initial={{ x: Math.random() * window.innerWidth, y: window.innerHeight + 50 }}
          animate={{ y: [-100, -window.innerHeight] }}
          transition={{
            duration: Math.random() * 35 + 40,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 15,
          }}
        />
      ))}
    </div>
  );
};

// Vague douce et moderne en bas du hero
const WaveBottom = () => (
  <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
    <svg className="relative block w-full h-32" viewBox="0 0 1440 120" preserveAspectRatio="none">
      <motion.path
        fill="#ffffff"
        opacity={0.95}
        d="M0,60 C320,100 720,20 1440,60 L1440,120 L0,120 Z"
        animate={{
          d: [
            "M0,60 C320,100 720,20 1440,60 L1440,120 L0,120 Z",
            "M0,70 C400,30 1040,90 1440,70 L1440,120 L0,120 Z",
            "M0,60 C320,100 720,20 1440,60 L1440,120 L0,120 Z",
          ],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  </div>
);

interface AboutPageProps {
  onBackToHome: () => void;
}

export default function AboutPage({ onBackToHome }: AboutPageProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const team = [
    { name: "Ahmed El Mansouri", role: "Fondateur & CEO", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face", description: "15 ans d'expérience en logistique et innovation digitale" },
    { name: "Fatima Zahra", role: "Directrice Technique", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop&crop=face", description: "Expertise en développement mobile et expérience utilisateur" },
    { name: "Mehdi Benjelloun", role: "Responsable Logistique", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face", description: "Spécialiste en optimisation des chaînes d'approvisionnement" }
  ];

  const stats = [
    { number: "0+", label: "Colis Livrés" },
    { number: "0%", label: "Taux de Satisfaction" },
    { number: "0+", label: "Villes Desservies" },
    { number: "0/0", label: "Support Client" }
  ];

  const values = [

    { title: "Proximité", description: "Nous plaçons la relation humaine au centre de notre activité. Être proches de nos clients, c’est comprendre leurs besoins, rester accessibles et construire une relation durable basée sur l’écoute et la disponibilité.", icon: MapPin },
    { title: "Confiance", description: "La confiance est le fondement de notre engagement. Nous travaillons en toute transparence, respectons nos délais et faisons preuve de constance dans la qualité de nos services. Nos clients savent qu’ils peuvent compter sur nous.", icon: Award },
    { title: "Sens du Service", description: "Nous servons avec attention sincère et professionnalisme. Chaque étape de la livraison est pensée pour offrir une expérience fluide, agréable et sécurisée. Le client n’est jamais laissé seul : nous l’accompagnons du début à la fin. Supprimer la partie qui suit.", icon: Target }
    
  ];

  return (
    <>
      <ParticlesBackground />

      <div className="relative bg-white">
       {/* HERO – Haut de l'image réduit */}
<section className="relative pt-16 pb-16 md:pt-20 md:pb-20 h-[80vh] md:h-[70vh] lg:min-h-screen flex items-center overflow-hidden">
  <div className="absolute inset-0">
    <div 
      className="absolute inset-0 bg-cover bg-center bg-no-repeat"
      style={{ 
        backgroundImage: 'url("https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")',
        // Image réduite et remontée
        transform: 'scale(1.6)',
        backgroundPosition: 'center 25%'
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/65 to-black/85 md:from-black/70 md:via-black/50 md:to-black/80"></div>
    </div>
  </div>
  
  {/* Wave modifiée pour mobile */}
  <div className="absolute bottom-0 left-0 w-full overflow-hidden">
    <svg className="w-full h-20 md:h-32" viewBox="0 0 1440 120" preserveAspectRatio="none">
      <path fill="#ffffff" d="M0,60 C320,100 720,20 1440,60 L1440,120 L0,120 Z" />
    </svg>
  </div>

  <motion.div
    initial={{ opacity: 0, y: 60 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1.2, ease: "easeOut" }}
    className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white"
  >
    <motion.h1
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 1 }}
      className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black mb-3 md:mb-4 lg:mb-6 leading-tight"
    >
      Qui <motion.span
        className="text-transparent bg-gradient-to-r from-[#f44d0b] to-[#e3440a] bg-clip-text"
        animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
        transition={{ duration: 10, repeat: Infinity }}
        style={{ backgroundSize: "200%" }}
      >Sommes Nous</motion.span>
    </motion.h1>
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8 }}
      className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 max-w-3xl md:max-w-4xl mx-auto leading-relaxed font-light px-2 sm:px-4"
    >
      Nous sommes une entreprise familiale de livraison, née d'une volonté simple : offrir à chaque client une expérience plus humaine, plus proche et plus transparente.
    </motion.p>
  </motion.div>
</section>

       {/* MISSION – Avec Lightbox Premium */}
<section className="py-16 bg-white relative">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-6">
          Notre <span className="text-transparent bg-gradient-to-r from-[#246475] to-[#1a4a5a] bg-clip-text">Mission</span>
        </h2>
        <p className="text-lg text-gray-600 mb-5 leading-relaxed">
        Offrir une expérience de livraison humaine, fiable et transparente Nous nous engageons à accompagner chaque client avec sérieux et bienveillance, en proposant un service simple, clair et agréable. Notre mission est de faire de chaque livraison un moment de confiance, où chaque colis est traité avec le plus grand soin.
        </p>
        <p className="text-lg text-gray-600 leading-relaxed">
         Notre objectif : rendre le suivi de colis aussi simple et transparent que possible, en mettant la technologie au service de votre tranquillité d'esprit.
        </p>
      </motion.div>

      {/* Image cliquable avec Lightbox */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="relative"
      >
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="cursor-zoom-in relative overflow-hidden rounded-3xl shadow-3xl"
          onClick={() => setLightboxOpen(true)}
        >
          <img
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=2070&q=80"
            alt="Équipe Tawssil"
            className="w-full h-auto rounded-3xl transition-all duration-700 hover:brightness-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l-4 4m0 0l-4-4m4 4V2" />
              </svg>
            </div>
          </div>
        </motion.div>

        {/* Décor orange animé */}
        <motion.div
          animate={{ rotate: [0, 12, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute -bottom-6 -right-6 w-20 h-20 bg-[#f44d0b] rounded-3xl shadow-2xl"
        />
      </motion.div>
    </div>
  </div>

  {/* LIGHTBOX – S'ouvre au clic */}
  {lightboxOpen && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setLightboxOpen(false)}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
    >
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.7, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="relative max-w-5xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=2070&q=80"
          alt="Équipe Tawssil - Vue agrandie"
          className="w-full rounded-3xl shadow-4xl"
        />

        {/* Bouton fermer */}
        <motion.button
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setLightboxOpen(false)}
          className="absolute -top-4 -right-4 bg-white rounded-full p-3 shadow-2xl hover:bg-gray-100 transition-all"
        >
          <X className="w-7 h-7 text-gray-800" />
        </motion.button>
      </motion.div>
    </motion.div>
  )}
</section>

        {/* VALEURS – Plus compact */}
        <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="max-w-6xl mx-auto px-4">
            <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} className="text-center mb-12">
              <h2 className="text-4xl sm:text-5xl font-black mb-4">
                Nos <span className="text-transparent bg-gradient-to-r from-[#246475] to-[#f44d0b] bg-clip-text">Valeurs</span>
                <p className="text-lg text-gray-600 mb-5 leading-relaxed">
                  Les principes fondamentaux qui guident chaque décision et chaque action
                </p>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15 }}
                  viewport={{ once: true, margin: "-100px" }}
                  whileHover={{ y: -12, scale: 1.05 }}
                  className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.8 }}
                    className="w-16 h-16 bg-gradient-to-br from-[#246475] to-[#1a4a5a] rounded-2xl flex items-center justify-center mb-6 shadow-xl"
                  >
                    <value.icon className="w-9 h-9 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ÉQUIPE – Plus resserré */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-100px" }} className="text-center mb-12">
              <h2 className="text-4xl sm:text-5xl font-black mb-4">
                Rencontrez notre <span className="text-transparent bg-gradient-to-r from-[#246475] to-[#f44d0b] bg-clip-text">Équipe</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {team.map((member, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15 }}
                  viewport={{ once: true, margin: "-100px" }}
                  whileHover={{ y: -16, scale: 1.08 }}
                  className="text-center group"
                >
                  <div className="relative inline-block mb-8">
                    <motion.img
                      whileHover={{ scale: 1.12 }}
                      src={member.image}
                      alt={member.name}
                      className="w-36 h-36 rounded-full object-cover shadow-2xl border-8 border-white group-hover:border-[#f44d0b] transition-all duration-500"
                    />
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                      className="absolute -bottom-3 -right-3 w-10 h-10 bg-[#f44d0b] rounded-full flex items-center justify-center shadow-xl"
                    >
                      <Star className="w-5 h-5 text-white fill-current" />
                    </motion.div>
                  </div>
                  <h3 className="text-2xl font-bold">{member.name}</h3>
                  <p className="text-[#f44d0b] font-bold text-lg mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CHIFFRES */}
        <section className="py-16 bg-gradient-to-br from-[#246475] to-[#1a4a5a]">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center text-white">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.15, type: "spring", stiffness: 200 }}
                  viewport={{ once: true, margin: "-100px" }}
                  whileHover={{ scale: 1.15 }}
                >
                  <div className="text-5xl lg:text-6xl font-black mb-3 bg-gradient-to-r from-white to-orange-200 bg-clip-text text-transparent">
                    {stat.number}
                  </div>
                  <div className="text-lg font-medium text-white/90">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA FINAL – Compact */}
        <section className="py-16 bg-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto px-4 text-center"
          >
            <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-12 shadow-2xl">
              <h2 className="text-4xl sm:text-4xl font-black mb-6">Prêt à vivre l'expérience Tawssil ?</h2>
              <p className="text-xl text-gray-600 mb-8">Tentez votre expérience avec nous dès aujourd’hui.</p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} onClick={onBackToHome}
                  className="bg-gradient-to-r from-[#f44d0b] to-[#e3440a] text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-2xl flex items-center justify-center space-x-3"
                >
                  <span>Commencer maintenant</span>
                  <ArrowRight className="w-6 h-6" />
                </motion.button>
                <motion.button whileHover={{ scale: 1.05 }} onClick={onBackToHome}
                  className="border-2 border-gray-400 text-gray-700 px-10 py-5 rounded-2xl font-bold hover:border-[#246475] hover:text-[#246475]"
                >
                  Nous contacter
                </motion.button>
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </>
  );
}