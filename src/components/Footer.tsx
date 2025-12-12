// src/components/Footer.tsx
import { Package } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: 'services' | 'about' | 'contact') => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-[#f44d0b] p-3 rounded-xl">
                <Package className="w-7 h-7 text-white" />
              </div>
              <span className="text-3xl font-bold">Tawssil</span>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed max-w-md">
              Votre partenaire de confiance pour une expérience de livraison moderne, transparente et fiable.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-xl mb-6">Navigation</h4>
            <ul className="space-y-4 text-gray-400">
              <li><button onClick={() => onNavigate('services')} className="hover:text-white transition">Services</button></li>
              <li><button onClick={() => onNavigate('about')} className="hover:text-white transition">À propos</button></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-white transition">Contact</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-xl mb-6">Contact</h4>
            <ul className="space-y-4 text-gray-400">
              <li>tawssilgo@gmail.com</li>
              <li>05 59 58 43 83</li>
              <li>Casablanca, Maroc</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-16 pt-8 text-center text-gray-500">
          <p>© 2025 Tawssil. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}