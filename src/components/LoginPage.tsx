import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Sparkles, AlertCircle } from 'lucide-react';
import authService from '../services/authService';

interface LoginPageProps {
  onLogin: () => void;
  onSwitchToSignup: () => void;
  onForgotPassword: () => void;
  onBackToHome: () => void;
}

export default function LoginPage({ onLogin, onForgotPassword, onBackToHome }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      // Appel à l'API de connexion
      await authService.login({ email, password });
      
      // Succès - redirection
      setTimeout(() => {
        setIsLoading(false);
        onLogin();
      }, 500);
    } catch (err: any) {
      setIsLoading(false);
      
      // Gestion des erreurs
      if (err.code === 'ERR_NETWORK' || err.code === 'ECONNREFUSED') {
        setError('❌ Le serveur backend n\'est pas démarré. Lancez "php artisan serve" dans votre backend Laravel.');
      } else if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else if (err.response?.status === 401) {
        setError('Email ou mot de passe incorrect');
      } else if (err.response?.status === 422) {
        setError('Veuillez vérifier vos informations');
      } else {
        setError('Erreur de connexion. Veuillez réessayer.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#246475]/15 flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Fond animé avec gradient orange très subtil + particules */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-900/20 via-black to-amber-900/20" />
        <motion.div
          animate={{
            background: [
              "radial-gradient(circle at 20% 80%, #f44d0b10 0%, transparent 50%)",
              "radial-gradient(circle at 80% 20%, #f44d0b10 0%, transparent 50%)",
              "radial-gradient(circle at 20% 80%, #f44d0b10 0%, transparent 50%)",
            ]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0"
        />
        
        {/* Particules oranges flottantes */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#f44d0b] rounded-full shadow-lg shadow-orange-500/50"
            initial={{ 
              x: Math.random() * window.innerWidth,
              y: window.innerHeight + 50
            }}
            animate={{ y: -100 }}
            transition={{
              duration: 25 + Math.random() * 25,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 15,
            }}
          />
        ))}
      </div>

      {/* Carte principale */}
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative z-10 max-w-md w-full"
      >
        <motion.div
          className="relative bg-gradient-to-b from-zinc-950/90 via-black/95 to-zinc-950/90 backdrop-blur-3xl rounded-3xl border border-orange-500/20 shadow-2xl overflow-hidden"
          style={{ boxShadow: "0 0 80px rgba(244, 77, 11, 0.15)" }}
          whileHover={{ boxShadow: "0 0 100px rgba(244, 77, 11, 0.25)" }}
        >
          {/* Glow orange autour de la carte */}
          <motion.div
            className="absolute -inset-1 bg-gradient-to-r from-[#f44d0b]/30 via-transparent to-[#f44d0b]/30 blur-3xl opacity-50"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 6, repeat: Infinity }}
          />

          <div className="relative p-10">
            {/* Logo + Titre */}
            <div className="text-center mb-10">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="inline-block mb-6"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-[#f44d0b] blur-3xl rounded-full animate-pulse"></div>
                  <div className="relative">
                    <img 
                      src="/logo.png" 
                      alt="Tawssil Logo" 
                      className="h-20 w-auto"
                    />
                  </div>
                </div>
              </motion.div>

              <p className="text-gray-400 mt-3 text-lg flex items-center justify-center gap-2">
                <Sparkles className="w-5 h-5 text-[#f44d0b]" />
                Connexion sécurisée
              </p>
            </div>

            {/* Formulaire */}
            <form onSubmit={handleSubmit} className="space-y-7">
              {/* Email */}
              <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-[#f44d0b] transition-colors z-10" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="votre@email.com"
                    className="w-full pl-12 pr-5 py-5 bg-white/5 border border-gray-700 rounded-2xl focus:border-[#f44d0b] focus:ring-4 focus:ring-[#f44d0b]/20 outline-none transition-all duration-300 text-white placeholder-gray-500 font-medium text-lg backdrop-blur-xl"
                    required
                  />
                </div>
              </motion.div>

              {/* Mot de passe */}
              <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-[#f44d0b] transition-colors z-10" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-14 py-5 bg-white/5 border border-gray-700 rounded-2xl focus:border-[#f44d0b] focus:ring-4 focus:ring-[#f44d0b]/20 outline-none transition-all duration-300 text-white placeholder-gray-500 font-medium text-lg backdrop-blur-xl"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#f44d0b] transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </motion.div>

              {/* Message d'erreur */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-2 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400"
                  >
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <p className="text-sm font-medium">{error}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Mot de passe oublié */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="text-right">
                <button type="button" onClick={onForgotPassword} className="text-sm font-medium text-[#f44d0b] hover:text-orange-400 transition-colors">
                  Mot de passe oublié ?
                </button>
              </motion.div>

              {/* Bouton de connexion */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isLoading || !email || !password}
                className="w-full relative bg-gradient-to-r from-[#f44d0b] to-[#e3440a] text-white py-5 rounded-2xl font-bold text-xl shadow-2xl hover:shadow-orange-500/40 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 overflow-hidden group"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  {isLoading ? "Connexion en cours..." : "Se connecter"}
                  {!isLoading && <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />}
                </span>
                <motion.div
                  className="absolute inset-0 bg-white/20"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.8 }}
                />
              </motion.button>
            </form>

            {/* Créer un compte */}
            {/* <div className="mt-8 text-center">
              <p className="text-gray-400">
                Pas de compte ?{' '}
                <button onClick={onSwitchToSignup} className="font-bold text-[#f44d0b] hover:text-orange-400 transition-colors">
                  Créer un compte gratuit
                </button>
              </p>
            </div> */}

            {/* Retour accueil */}
            <div className="mt-6 text-center">
              <button onClick={onBackToHome} className="text-gray-500 hover:text-white transition-colors text-sm font-medium">
                ← Retour à l'accueil
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}