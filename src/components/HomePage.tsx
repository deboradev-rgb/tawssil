import { MapPin, Shield, Truck, ArrowRight, Sparkles, Smartphone, CheckCircle, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import MotionSection from './ui/MotionSection';

interface HomePageProps {
  onTrack: (code: string) => void;
  onNavigate: (page: 'services' | 'about' | 'contact') => void;
}

function HomePage({ onTrack, onNavigate }: HomePageProps) {
  const handleTrackPackage = () => onTrack('');

  const features = [
    { icon: MapPin, title: "Suivi en Temps Réel", description: "Localisation GPS précise de votre colis à chaque instant", color: "#f44d0b" },
    { icon: Clock, title: "Notifications Instantanées", description: "Alertes push pour chaque étape de la livraison", color: "#246475" },
    { icon: Shield, title: "Sécurité Garantie", description: "Vos colis assurés et suivis de manière sécurisée", color: "#f44d0b" },
    { icon: Truck, title: "Livraison Rapide", description: "Service express dans les plus brefs délais", color: "#246475" }
  ];

  const appFeatures = [
    "Interface intuitive et facile à utiliser",
    "Notifications en temps réel",
    "Historique complet des livraisons",
    "Support client 24/7",
    "Multi-langues disponible",
  ];

  return (
    <div className="bg-white overflow-x-hidden">
      {/* HERO SECTION - Ultra vivant */}
      <MotionSection className="pt-28 pb-20 lg:pt-32 lg:pb-24 bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Texte */}
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="text-center lg:text-left space-y-8"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300, delay: 0.3 }}
                className="inline-flex items-center space-x-2 bg-white/90 backdrop-blur rounded-2xl px-5 py-3 shadow-xl border border-gray-100"
              >
                <Sparkles className="w-5 h-5 text-[#f44d0b] animate-pulse" />
                <span className="text-sm font-bold text-gray-800">L'application de livraison intelligente</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-5xl sm:text-6xl lg:text-7xl font-black text-gray-900 leading-tight"
              >
                Suivi de colis<br />
                <motion.span
                  className="text-transparent bg-gradient-to-r from-[#246475] via-[#f44d0b] to-[#e3440a] bg-clip-text"
                  animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  style={{ backgroundSize: "200% 200%" }}
                >
                  révolutionnaire
                </motion.span>
              </motion.h1>

              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Découvrez une nouvelle façon de suivre vos livraisons. Simple, rapide et totalement transparent.
              </motion.p>

              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
                <motion.button
                  onClick={handleTrackPackage}
                  className="group bg-gradient-to-r from-[#f44d0b] to-[#e3440a] text-white px-8 py-5 rounded-2xl font-bold text-lg shadow-2xl flex items-center justify-center whitespace-nowrap"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Commencer maintenant</span>
                  <motion.div animate={{ x: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.6 }} className="ml-3">
                    <ArrowRight className="w-5 h-5" />
                  </motion.div>
                </motion.button>

                <motion.button 
                  whileHover={{ scale: 1.05 }} 
                  onClick={() => onNavigate('services')} 
                  className="border-2 border-gray-300 text-gray-700 px-8 py-5 rounded-2xl font-bold hover:border-[#246475] hover:text-[#246475] transition-all whitespace-nowrap"
                >
                  Explorer les services
                </motion.button>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="grid grid-cols-3 gap-8 pt-10">
                {[{ number: "0K+", label: "Livraisons" }, { number: "0%", label: "Satisfaction" }, { number: "24h", label: "Délai moyen" }].map((stat, i) => (
                  <motion.div key={i} whileHover={{ scale: 1.15 }} className="text-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 400, delay: i * 0.2 }}
                      className="text-4xl font-black text-transparent bg-gradient-to-r from-[#246475] to-[#f44d0b] bg-clip-text"
                    >
                      {stat.number}
                    </motion.div>
                    <div className="text-gray-600 font-medium mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Capture suivi de colis - Image */}
            <motion.div
              initial={{ opacity: 0, x: 100, rotate: -8 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="relative"
            >
              <motion.div 
                animate={{ y: [-15, 8, -15] }} 
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} 
                className="relative mx-auto lg:mx-0 max-w-sm"
              >
                {/* Téléphone avec image */}
                <div className="relative z-10 bg-black rounded-[2.5rem] p-3 shadow-2xl border-8 border-gray-800">
                  <img 
                    src="/WhatsApp Image 2025-12-09 at 4.43.51 PM.jpeg" 
                    alt="Suivi de colis" 
                    className="w-full rounded-[2rem] shadow-xl"
                  />
                </div>

                {/* Animations de fond */}
                <motion.div animate={{ y: [0, -15, 0], rotate: [0, 360] }} transition={{ duration: 10, repeat: Infinity }} className="absolute -top-8 -left-8 w-20 h-20 bg-[#246475]/20 rounded-full blur-xl" />
                <motion.div animate={{ y: [0, 15, 0], scale: [1, 1.3, 1] }} transition={{ duration: 5, repeat: Infinity }} className="absolute -bottom-10 -right-10 w-24 h-24 bg-[#f44d0b]/20 rounded-full blur-xl" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </MotionSection>

      {/* FEATURES - Cartes animées avec image 032-4.jpg à gauche */}
      <MotionSection className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section du titre avec image à gauche */}
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-12 mb-16">
            {/* Image 032-4.jpg à gauche */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/3 max-w-md"
            >
              <div className="relative">
                <div className="bg-gradient-to-br from-[#246475] to-[#1a4a5a] rounded-2xl p-2 shadow-2xl transform hover:scale-[1.02] transition-transform duration-300">
                  <div className="bg-white rounded-xl overflow-hidden">
                    <img 
                      src="/032-4.jpg" 
                      alt="Service de livraison Tawssil" 
                      className="w-full h-auto object-cover rounded-xl hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
                {/* Décoration */}
                <div className="absolute -top-3 -right-3 w-12 h-12 bg-[#f44d0b] rounded-full flex items-center justify-center shadow-lg">
                  <Truck className="w-6 h-6 text-white" />
                </div>
                <div className="absolute -bottom-3 -left-3 w-10 h-10 bg-[#246475] rounded-full flex items-center justify-center shadow-lg">
                  <Shield className="w-5 h-5 text-white" />
                </div>
              </div>
            </motion.div>

            {/* Titre et description à droite */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full lg:w-2/3 text-center lg:text-left"
            >
              <div className="inline-flex items-center space-x-2 bg-gray-100 rounded-full px-5 py-2 mb-4">
                <Sparkles className="w-4 h-4 text-[#f44d0b]" />
                <span className="text-sm font-bold text-gray-700">Notre engagement</span>
              </div>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 mb-6">
                Une Expérience <span className="text-transparent bg-gradient-to-r from-[#246475] to-[#f44d0b] bg-clip-text">d'Excellence</span>
              </h2>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Chez Tawssil, nous construisons une relation de confiance avec chacun de nos clients. 
                Notre mission est de vous offrir une expérience de livraison transparente, sécurisée et efficace.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-[#246475] rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">Service 24/7</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-[#f44d0b] rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">Assurance incluse</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Cartes de features */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15, duration: 0.7 }}
                whileHover={{ y: -16, scale: 1.06 }}
                className="group bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 border border-gray-200 hover:border-[#f44d0b] hover:shadow-2xl transition-all duration-500 cursor-pointer"
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.7 }}
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-2xl"
                  style={{ backgroundColor: feature.color }}
                >
                  <feature.icon className="w-9 h-9 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Message en dessous */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mt-16 text-center"
          >
            <div className="inline-block bg-gradient-to-r from-[#246475]/10 to-[#f44d0b]/10 rounded-2xl p-6">
              <p className="text-xl text-gray-700 font-medium">
                <span className="text-[#246475] font-bold">Fiable</span> • 
                <span className="text-[#f44d0b] font-bold mx-4">Rapide</span> • 
                <span className="text-[#246475] font-bold">Sécurisé</span>
              </p>
              <p className="text-gray-600 mt-2">Notre engagement envers votre satisfaction</p>
            </div>
          </motion.div>
        </div>
      </MotionSection>

      {/* APP FEATURES */}
      <MotionSection className="py-20 bg-gradient-to-br from-[#246475] to-[#1a4a5a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} className="inline-flex items-center space-x-2 bg-white/20 rounded-full px-5 py-3 mb-8">
                <Smartphone className="w-5 h-5 text-[#f44d0b]" />
                <span className="font-bold">Application Mobile</span>
              </motion.div>

              <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl font-bold mb-6">
                Téléchargez l'application<br />
                <span className="text-[#f44d0b]">Tawssil</span>
              </motion.h2>

              <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-xl text-white/90 mb-10 leading-relaxed">
                Disponible sur iOS et Android. Suivez vos colis où que vous soyez, avec des notifications en temps réel.
              </motion.p>

              <div className="space-y-5 mb-10">
                {appFeatures.map((f, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex items-center space-x-4">
                    <CheckCircle className="w-6 h-6 text-[#f44d0b] flex-shrink-0" />
                    <span className="text-white/90 text-lg">{f}</span>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-wrap gap-5">
                <motion.button whileHover={{ scale: 1.05 }} className="bg-white text-[#246475] px-8 py-4 rounded-xl font-bold shadow-lg">App Store</motion.button>
                <motion.button whileHover={{ scale: 1.05 }} className="bg-white text-[#246475] px-8 py-4 rounded-xl font-bold shadow-lg">Google Play</motion.button>
              </div>
            </div>

            <div className="flex justify-center">
              <motion.div 
                initial={{ opacity: 0, x: 100, rotate: 8 }} 
                whileInView={{ opacity: 1, x: 0, rotate: 0 }} 
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="relative max-w-sm"
              >
                <motion.div 
                  animate={{ y: [-15, 8, -15] }} 
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                >
                  {/* Téléphone avec image Mes Colis */}
                  <div className="relative z-10 bg-black rounded-[2.5rem] p-3 shadow-2xl border-8 border-gray-800">
                    <img 
                      src="/WhatsApp Image 2025-12-09 at 4.43.52 PM.jpeg" 
                      alt="Mes Colis" 
                      className="w-full rounded-[2rem] shadow-xl"
                    />
                  </div>

                  {/* Animations de fond */}
                  <motion.div animate={{ y: [0, -15, 0], rotate: [0, 360] }} transition={{ duration: 10, repeat: Infinity }} className="absolute -top-8 -right-8 w-20 h-20 bg-[#246475]/20 rounded-full blur-xl" />
                  <motion.div animate={{ y: [0, 15, 0], scale: [1, 1.3, 1] }} transition={{ duration: 5, repeat: Infinity }} className="absolute -bottom-10 -left-10 w-24 h-24 bg-[#f44d0b]/20 rounded-full blur-xl" />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </MotionSection>

      {/* FINAL CTA avec image réduite circulant de gauche à droite */}
      <MotionSection className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4">
          <div className="relative z-10">
            {/* Image réduite circulant de gauche à droite - COMPLÈTE */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "100vw" }}
              transition={{ 
                duration: 60,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute -top-20 left-0 w-[600px] h-[300px] hidden lg:block opacity-25"
            >
              <img 
                src="/032-7.jpg" 
                alt="Logistique Tawssil" 
                className="w-full h-full object-contain"
              />
            </motion.div>

            {/* Contenu principal */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="relative bg-gradient-to-br from-white/95 to-blue-50/95 backdrop-blur-sm rounded-3xl p-12 border border-gray-200 shadow-xl"
            >
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-6">
                  Prêt à révolutionner vos livraisons ?
                </h2>
                <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                  Rejoignez la communauté Tawssil dès aujourd'hui.
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <motion.button 
                    onClick={handleTrackPackage} 
                    className="bg-gradient-to-r from-[#f44d0b] to-[#e3440a] text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-2xl"
                    whileHover={{ scale: 1.08 }}
                  >
                    Suivre un colis <ArrowRight className="inline ml-3" />
                  </motion.button>
                  <motion.button 
                    onClick={() => onNavigate('contact')} 
                    className="border-2 border-gray-400 text-gray-700 px-10 py-5 rounded-2xl font-bold hover:border-[#246475] hover:text-[#246475]"
                    whileHover={{ scale: 1.05 }}
                  >
                    Nous contacter
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </MotionSection>
    </div>
  );
}

export default HomePage;