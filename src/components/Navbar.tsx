// src/components/Navbar.tsx
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import MotionButton from './ui/MotionButton';
import { useState } from 'react';

interface NavbarProps {
  activePage: 'home' | 'about' | 'services' | 'contact';
  onNavigate: (page: 'home' | 'about' | 'services' | 'contact') => void;
  onTrack: () => void;
}

export default function Navbar({ activePage, onNavigate, onTrack }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: 'Accueil', value: 'home' as const },
    { label: 'À propos', value: 'about' as const },
    { label: 'Services', value: 'services' as const },
    { label: 'Contact', value: 'contact' as const },
  ];

  const isActive = (value: string) => activePage === value;

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 w-full bg-gradient-to-r from-[#246475]/95 to-[#1a4a5a]/95 backdrop-blur-xl z-50 border-b border-white/10 shadow-2xl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center space-x-3"
          >
            <img src="/logo.png" alt="Tawssil" className="w-15 h-12 object-contain drop-shadow-lg" />
            <span className="text-2xl font-bold text-white drop-shadow">Tawssil</span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-10">
            {navItems.map((item) => (
              isActive(item.value) ? (
                <div key={item.value} className="text-white font-bold relative">
                  {item.label}
                  <motion.div
                    className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#f44d0b]"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                </div>
              ) : (
                <motion.button
                  key={item.value}
                  whileHover={{ scale: 1.1 }}
                  onClick={() => onNavigate(item.value)}
                  className="text-white/90 hover:text-white font-medium"
                >
                  {item.label}
                </motion.button>
              )
            ))}
          </div>

          {/* Bouton Suivre + Burger */}
          <div className="flex items-center space-x-4">
            <MotionButton
              onClick={onTrack}
              className="bg-gradient-to-r from-[#f44d0b] to-[#e3440a] text-white px-6 py-2.5 rounded-xl font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all hidden sm:block"
              whileHover={{ boxShadow: "0 20px 35px rgba(244, 77, 11, 0.5)" }}
            >
              Suivre un colis
            </MotionButton>

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-white">
              <motion.div animate={{ rotate: isMenuOpen ? 180 : 0 }}>
                {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </motion.div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="md:hidden py-6 border-t border-white/20"
          >
            <div className="flex flex-col space-y-5">
              {navItems.map((item) => (
                isActive(item.value) ? (
                  <div key={item.value} className="text-white font-bold text-lg py-3 relative">
                    {item.label}
                    <div className="absolute bottom-0 left-0 w-12 h-0.5 bg-[#f44d0b]" />
                  </div>
                ) : (
                  <button
                    key={item.value}
                    onClick={() => { onNavigate(item.value); setIsMenuOpen(false); }}
                    className="text-white/90 hover:text-white text-left py-3 font-medium text-lg"
                  >
                    {item.label}
                  </button>
                )
              ))}
              <MotionButton
                onClick={() => { onTrack(); setIsMenuOpen(false); }}
                className="bg-gradient-to-r from-[#f44d0b] to-[#e3440a] text-white px-8 py-4 rounded-xl font-bold shadow-2xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Suivre un colis
              </MotionButton>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}