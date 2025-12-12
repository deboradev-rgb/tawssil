import { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, Search, ArrowLeft, User, LogOut } from 'lucide-react';
import authService from '../services/authService';

interface TrackingCodeInputProps {
  onSubmit: (code: string) => void;
  onBackToHome: () => void;
  onLogout: () => void;
}

export default function TrackingCodeInput({ onSubmit, onBackToHome, onLogout }: TrackingCodeInputProps) {
  const [trackingCode, setTrackingCode] = useState('');
  const [error, setError] = useState('');
  const user = authService.getCurrentUser();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!trackingCode.trim()) {
      setError('Veuillez entrer un code de suivi');
      return;
    }

    if (trackingCode.length < 6) {
      setError('Le code de suivi doit contenir au moins 6 caractères');
      return;
    }

    onSubmit(trackingCode);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Header avec info utilisateur */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-700 mb-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-orange-500/20 p-2 rounded-full">
                <User className="w-5 h-5 text-[#f44d0b]" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Connecté en tant que</p>
                <p className="font-semibold text-white">{user?.prenom} {user?.nom}</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
              title="Déconnexion"
            >
              <LogOut className="w-5 h-5 text-gray-400 hover:text-white" />
            </button>
          </div>
        </motion.div>

        {/* Formulaire de tracking */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-700"
        >
          {/* Logo et titre */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-6">
              <img 
                src="/logo.png" 
                alt="Tawssil Logo" 
                className="h-16 w-auto"
              />
            </div>
            <h1 className="text-2xl font-bold text-white">Suivre mon colis</h1>
            <p className="text-gray-400 mt-2">Entrez votre code de suivi pour voir les détails</p>
          </div>

          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Code de suivi
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Package className="h-5 w-5 text-gray-500" />
                </div>
                <input
                  type="text"
                  value={trackingCode}
                  onChange={(e) => {
                    setTrackingCode(e.target.value);
                    setError('');
                  }}
                  placeholder="Ex: TW123456789"
                  className="w-full pl-12 pr-4 py-4 bg-gray-700 border border-gray-600 text-white rounded-xl focus:ring-2 focus:ring-[#f44d0b] focus:border-[#f44d0b] outline-none transition-colors text-lg font-mono placeholder-gray-500"
                  maxLength={20}
                  autoFocus
                />
              </div>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-400 text-sm mt-2"
                >
                  {error}
                </motion.p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-[#f44d0b] text-white py-4 px-6 rounded-xl font-semibold hover:bg-[#e0450a] transition-colors flex items-center justify-center space-x-2 shadow-lg shadow-orange-500/20"
            >
              <Search className="w-5 h-5" />
              <span>Rechercher</span>
            </button>
          </form>

          {/* Bouton retour */}
          <button
            onClick={onBackToHome}
            className="w-full mt-4 text-gray-400 hover:text-white py-3 px-4 rounded-xl hover:bg-gray-700 transition-colors flex items-center justify-center space-x-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour à l'accueil</span>
          </button>
        </motion.div>

        {/* Info supplémentaire */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mt-6 text-sm text-gray-400"
        >
          <p>Vous ne trouvez pas votre code de suivi ?</p>
          <p className="mt-1">Vérifiez votre email de confirmation ou contactez-nous.</p>
        </motion.div>
      </div>
    </div>
  );
}
