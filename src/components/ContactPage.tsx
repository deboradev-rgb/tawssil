import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Package, Mail, Phone, MapPin, Clock, Send, ArrowRight,
  MessageCircle, Headphones, Zap, Star, ChevronDown, Check, Edit3
} from 'lucide-react';

interface ContactPageProps {
  onBackToHome: () => void;
}

export default function ContactPage({ onBackToHome }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', subject: '', message: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  // États pour le formulaire magique
  const [activeField, setActiveField] = useState<string | null>(null);
  const [tempValue, setTempValue] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      alert('Message envoyé avec succès ! Nous vous recontacterons dans les plus brefs délais.');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 2000);
  };

  const openFieldEditor = (fieldKey: string) => {
    setActiveField(fieldKey);
    setTempValue(formData[fieldKey as keyof typeof formData] || '');
  };

  const handleValidateField = () => {
    if (activeField) {
      setFormData(prev => ({ ...prev, [activeField]: tempValue.trim() }));
      setTempValue('');
      setActiveField(null);
    }
  };

  const subjects = [
    "Demande d'information", "Demande de devis", "Support technique",
    "Réclamation", "Partenariat", "Autre"
  ];

  const fields = [
    { key: 'name', label: 'Nom complet', placeholder: 'Ahmed Benali' },
    { key: 'email', label: 'Email', placeholder: 'ahmed@exemple.ma' },
    { key: 'phone', label: 'Téléphone', placeholder: '+212 6 00 00 00 00' },
    { key: 'message', label: 'Votre message', placeholder: 'Décrivez votre besoin...', isTextarea: true },
  ];

  // Particules subtiles
  const ParticlesBackground = () => (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {Array.from({ length: 28 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-[#f44d0b]/20 rounded-full blur-md"
          initial={{ x: Math.random() * window.innerWidth, y: window.innerHeight + 50 }}
          animate={{ y: -200 }}
          transition={{
            duration: Math.random() * 35 + 35,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 15,
          }}
        />
      ))}
    </div>
  );

  const WaveBottom = () => (
    <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
      <svg className="relative block w-full h-32" viewBox="0 0 1440 120" preserveAspectRatio="none">
        <motion.path
          fill="#ffffff"
          opacity={0.95}
          d="M0,60 C320,100 720,20 1440,60 L1440,120 L0,120 Z"
          animate={{
            d: [
              "M0,60 C320,100 720,20 1440,60 L1440,120 Z",
              "M0,70 C400,30 1040,90 1440,70 L1440,120 L0,120 Z",
              "M0,60 C320,100 720,20 1440,60 L1440,120 L0,120 Z",
            ],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );

  const contactInfo = [
    { icon: Phone, title: "Numéro Téléphone ", content: "05 59 58 43 83", description: "Lun - Ven, 8h - 18h", color: "#246475" },
    { icon: Headphones, title: "Support Urgent", content: "05 59 58 43 83", description: "24h/24 - 7j/7", color: "#f44d0b", popular: true },
    { icon: Mail, title: "Email Principal", content: "tawssilgo@gmail.com", description: "Réponse sous 1h", color: "#246475" },
    { icon: MapPin, title: "Siège Social", content: " Alger, Algéri", description: "Algéri", color: "#246475" }
  ];

  const departments = [
    { icon: MessageCircle, title: "Service Client", description: "Suivi de colis, réclamations, informations", contact: "client@Tawssil.ma", color: "#246475" },
    { icon: Zap, title: "Support Technique", description: "Problèmes techniques, assistance plateforme", contact: "support@Tawssil.ma", color: "#f44d0b" },
    { icon: Package, title: "Service Commercial", description: "Devis, partenariats, solutions entreprises", contact: "commercial@Tawssil.ma", color: "#246475" }
  ];

  const stats = [
    { number: "0/0", label: "Support disponible", icon: Clock },
    { number: "1h", label: "Délai réponse moyen", icon: Zap },
    { number: "0%", label: "Satisfaction client", icon: Star }
   
  ];

  return (
    <>
      <ParticlesBackground />

      <div className="relative bg-gradient-to-b from-slate-50 to-white">
        {/* HERO - Image à gauche, texte à droite */}
        <section className="relative pt-12 pb-16 lg:pb-24 min-h-[80vh] flex items-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80")' }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40" />
          </div>
          <WaveBottom />

          <motion.div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20 mb-8 ml-4 lg:ml-0">
              <MessageCircle className="w-5 h-5 text-[#f44d0b]" />
              <span className="text-sm font-semibold">Support 24/7</span>
            </motion.div>

            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 mb-8">
              {/* Image 032-5.jpg à GAUCHE */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="lg:w-1/2 flex justify-center order-1 lg:order-1"
              >
                <div className="relative w-full max-w-lg">
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
                    <img 
                      src="/032-6.png" 
                      alt="Contact Tawssil" 
                      className="w-full h-auto object-cover"
                      style={{ maxHeight: '400px' }}
                    />
                    {/* Overlay subtil pour mieux intégrer l'image */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>
                  {/* Effet de bordure subtil */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-[#f44d0b] to-[#246475] rounded-2xl opacity-30 blur-sm -z-10" />
                  
                  {/* Badge sur l'image */}
                  <div className="absolute -bottom-3 -right-3 bg-gradient-to-r from-[#f44d0b] to-[#e3440a] text-white px-4 py-2 rounded-xl shadow-lg font-bold text-sm flex items-center gap-2">
                    <Star className="w-4 h-4 fill-current" />
                    Tawssil Go
                  </div>
                </div>
              </motion.div>

              {/* Titre et texte à DROITE */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="lg:w-1/2 text-center lg:text-left order-2 lg:order-2"
              >
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-white">
                  Contactez-<span className="text-[#f44d0b]">nous</span>
                </h1>
                <p className="text-lg sm:text-xl lg:text-2xl text-white/90 mb-8">
                  Notre équipe est à votre écoute pour répondre à toutes vos questions et vous accompagner
                </p>
                
                {/* Points clés */}
                <div className="space-y-4 mb-8">
                  {[
                    "✓ Réponse sous 1 heure",
                    "✓ Support technique 24/7",
                    "✓ Solutions sur mesure",
                    "✓ Devis gratuit"
                  ].map((item, index) => (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="flex items-center gap-3 text-white/80"
                    >
                      <div className="w-6 h-6 bg-[#f44d0b] rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-lg">{item}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Bouton CTA */}
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  onClick={onBackToHome}
                  className="bg-gradient-to-r from-[#f44d0b] to-[#e3440a] text-white px-8 py-4 rounded-xl font-semibold hover:scale-105 transition-all duration-300 flex items-center justify-center lg:justify-start gap-3 shadow-xl"
                >
                  <Phone className="w-5 h-5" />
                  Discuter avec un expert
                </motion.button>
              </motion.div>
            </div>

            {/* Indicateur de défilement */}
            <motion.div 
              className="mt-12 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <div className="flex flex-col items-center">
                <span className="text-white/70 text-sm mb-2">Découvrez nos services</span>
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
                  <motion.div 
                    className="w-1 h-3 bg-white rounded-full mt-2"
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* STATISTIQUES - Flexbox */}
        <section className="py-12 lg:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-stretch gap-4 lg:gap-8">
              {stats.map((stat, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ scale: 1.08 }}
                  className="flex-1 bg-gradient-to-br from-slate-50 to-white rounded-2xl p-4 lg:p-6 text-center border border-slate-200 hover:border-[#246475] transition-all duration-300 hover:shadow-lg"
                >
                  <div className="w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-[#65787e] to-[#1a4a5a] rounded-2xl flex items-center justify-center mb-3 lg:mb-4 mx-auto">
                    <stat.icon className="w-6 h-6 lg:w-7 lg:h-7 text-white" />
                  </div>
                  <div className="text-2xl lg:text-3xl font-bold text-slate-900 mb-1 lg:mb-2">
                    {stat.number}
                  </div>
                  <div className="text-slate-600 text-sm lg:text-base font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FORMULAIRE + INFOS CONTACT */}
        <section className="py-12 lg:py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

              {/* FORMULAIRE ÉLÉGANT & COMPACT */}
              <motion.div
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl p-8 lg:p-10 shadow-xl border border-slate-100"
              >
                <div className="text-center mb-8">
                  <h3 className="text-2xl lg:text-3xl font-bold text-slate-900">Contactez-nous</h3>
                  <p className="text-slate-600 mt-2 text-sm">Cliquez sur un champ pour le remplir ou le modifier</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">

                  {fields.map((field) => (
                    <motion.button
                      key={field.key}
                      type="button"
                      whileHover={{ scale: 1.015 }}
                      whileTap={{ scale: 0.985 }}
                      onClick={() => openFieldEditor(field.key)}
                      className={`w-full text-left px-5 py-4 rounded-2xl border transition-all duration-300 group
                        ${formData[field.key as keyof typeof formData]
                          ? 'border-emerald-500/30 bg-emerald-50/50 shadow-sm'
                          : 'border-slate-200 bg-white hover:border-[#f44d0b]/30 hover:bg-orange-50/30'
                        }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-slate-500 font-medium">{field.label}</p>
                          <p className={`mt-1 text-base font-medium ${formData[field.key as keyof typeof formData] ? 'text-slate-900' : 'text-slate-400'}`}>
                            {formData[field.key as keyof typeof formData] || field.placeholder}
                          </p>
                        </div>
                        {formData[field.key as keyof typeof formData] ? (
                          <Edit3 className="w-4 h-4 text-emerald-600 opacity-0 group-hover:opacity-100 transition" />
                        ) : (
                          <div className="w-5 h-5 rounded-full border-2 border-dashed border-slate-300" />
                        )}
                      </div>
                    </motion.button>
                  ))}

                  {/* SUJET */}
                  <div className="relative">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.015 }}
                      whileTap={{ scale: 0.985 }}
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      className="w-full px-5 py-4 rounded-2xl border border-slate-200 bg-white hover:border-[#f44d0b]/30 transition-all flex items-center justify-between"
                    >
                      <span className={formData.subject ? "text-slate-900 font-medium" : "text-slate-400"}>
                        {formData.subject || "Sélectionnez un sujet"}
                      </span>
                      <ChevronDown className={`w-5 h-5 text-[#f44d0b] transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                    </motion.button>

                    <AnimatePresence>
                      {isDropdownOpen && (
                        <motion.ul
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          className="absolute z-30 w-full mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden"
                        >
                          {subjects.map((s) => (
                            <motion.li
                              key={s}
                              whileHover={{ backgroundColor: "#f44d0b", color: "white" }}
                              onClick={() => {
                                setFormData(prev => ({ ...prev, subject: s }));
                                setIsDropdownOpen(false);
                              }}
                              className="px-5 py-3 cursor-pointer text-sm font-medium"
                            >
                              {s}
                            </motion.li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* BOUTON ENVOI */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isLoading || !formData.name || !formData.email || !formData.message}
                    className="w-full bg-gradient-to-r from-[#f44d0b] to-[#e3440a] text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3"
                  >
                    {isLoading ? "Envoi en cours..." : <>Envoyer le message <Send className="w-5 h-5" /></>}
                  </motion.button>
                </form>
              </motion.div>

              {/* COLONNE DROITE – INFOS CONTACT */}
              <motion.div initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-6 lg:space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
                  {contactInfo.map((info, i) => (
                    <motion.div key={i} whileHover={{ y: -8, scale: 1.03 }} className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200 group relative overflow-hidden">
                      {info.popular && (
                        <div className="absolute -top-3 -right-3 bg-[#f44d0b] text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg flex items-center gap-1">
                          <Star className="w-3 h-3 fill-current" /> URGENT
                        </div>
                      )}
                      <div className="flex items-start space-x-4">
                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg" style={{ backgroundColor: info.color }}>
                          <info.icon className="w-7 h-7 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-900">{info.title}</h4>
                          <p className="text-slate-800 font-medium mt-1">{info.content}</p>
                          <p className="text-slate-600 text-sm mt-1">{info.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Services spécialisés */}
                <div className="bg-gradient-to-br from-[#246475] to-[#1a4a5a] rounded-3xl p-8 text-white shadow-lg">
                  <h4 className="font-bold text-xl mb-6">Services spécialisés</h4>
                  {departments.map((dept, i) => (
                    <div key={i} className="flex items-start space-x-4 mb-6 last:mb-0">
                      <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                        <dept.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h5 className="font-semibold text-lg">{dept.title}</h5>
                        <p className="text-white/80 text-sm mt-1">{dept.description}</p>
                        <p className="text-white font-medium mt-2">{dept.contact}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-gradient-to-r from-[#f44d0b] to-[#e3440a] rounded-3xl p-8 text-white text-center shadow-lg">
                  <h4 className="font-bold text-xl mb-3">Urgence ?</h4>
                  <p className="text-white/90 mb-6">Appelez notre service d'urgence 24h/24</p>
                  <button className="bg-white text-[#f44d0b] px-8 py-4 rounded-xl font-semibold hover:scale-105 transition flex items-center justify-center gap-2 mx-auto shadow-md">
                    <Phone className="w-5 h-5" />
                    Appeler 05 59 58 43 83
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* POPUP ÉLÉGANTE */}
        <AnimatePresence>
          {activeField && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setActiveField(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl"
                onClick={e => e.stopPropagation()}
              >
                <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <Edit3 className="w-5 h-5 text-[#f44d0b]" />
                  {fields.find(f => f.key === activeField)?.label}
                </h3>

                {fields.find(f => f.key === activeField)?.isTextarea ? (
                  <textarea
                    value={tempValue}
                    onChange={e => setTempValue(e.target.value)}
                    rows={5}
                    className="w-full mt-4 px-4 py-3 border border-slate-300 rounded-xl focus:border-[#f44d0b] focus:outline-none resize-none"
                    autoFocus
                  />
                ) : (
                  <input
                    type={activeField === 'email' ? 'email' : activeField === 'phone' ? 'tel' : 'text'}
                    value={tempValue}
                    onChange={e => setTempValue(e.target.value)}
                    className="w-full mt-4 px-4 py-3 border border-slate-300 rounded-xl focus:border-[#f44d0b] focus:outline-none"
                    autoFocus
                    onKeyDown={e => e.key === 'Enter' && handleValidateField()}
                  />
                )}

                <div className="flex gap-3 mt-6">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleValidateField}
                    className="flex-1 bg-gradient-to-r from-[#f44d0b] to-[#e3440a] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"
                  >
                    Confirmer <Check className="w-5 h-5" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveField(null)}
                    className="flex-1 bg-slate-100 text-slate-700 py-3 rounded-xl font-bold"
                  >
                    Annuler
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* CTA FINAL */}
        <section className="py-16 lg:py-24 bg-white">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="max-w-4xl mx-auto px-4 text-center"
          >
            <motion.div
              className="relative bg-gradient-to-br from-slate-50 to-blue-50 rounded-3xl p-8 lg:p-12 border border-slate-200 shadow-lg overflow-hidden"
              whileHover={{ 
                shadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)",
                borderColor: "rgba(244, 77, 11, 0.15)"
              }}
              transition={{ duration: 0.5 }}
            >
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-[#f44d0b]/3 to-transparent opacity-0"
                animate={{ opacity: [0, 0.4, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />

              <motion.h2 
                className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4 lg:mb-6 relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                Prêt à simplifier votre logistique ?
              </motion.h2>

              <motion.p 
                className="text-lg lg:text-xl text-slate-600 mb-6 lg:mb-8 max-w-2xl mx-auto leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                Contactez-nous dès aujourd'hui pour une solution sur mesure adaptée à vos besoins
              </motion.p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button 
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onBackToHome}
                  className="relative bg-gradient-to-r from-[#f44d0b] to-[#e3440a] text-white px-6 lg:px-8 py-3 lg:py-4 rounded-xl font-semibold shadow-xl transition-all duration-300 flex items-center justify-center space-x-2 overflow-hidden group"
                >
                  <span className="relative z-10">Demander un devis gratuit</span>
                  <motion.div
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                  >
                    <ArrowRight className="w-5 h-5" />
                  </motion.div>
                  
                  <motion.div 
                    className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.7 }}
                  />
                </motion.button>

                <motion.button 
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(36, 100, 117, 0.05)" }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onBackToHome}
                  className="border-2 border-slate-300 text-slate-700 px-6 lg:px-8 py-3 lg:py-4 rounded-xl font-semibold transition-all duration-300 hover:border-[#246475] hover:text-[#246475]"
                >
                  Voir nos services
                </motion.button>
              </div>

              <motion.div 
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-[#f44d0b]/30 to-transparent rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: 128 }}
                transition={{ delay: 0.8, duration: 1.2, ease: "easeOut" }}
              />
            </motion.div>
          </motion.div>
        </section>
      </div>
    </>
  );
}