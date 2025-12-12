import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Layout from './components/Layout';
import HomePage from './components/HomePage';
import TrackingCodeInput from './components/TrackingCodeInput';
import TrackingResults from './components/TrackingResults';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import ForgotPasswordPage from './components/ForgotPasswordPage';
import ServicesPage from './components/ServicesPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import GlobalLoader from './components/ui/GlobalLoader';
import authService from './services/authService';

type AppState = 'home' | 'tracking-input' | 'tracking' | 'login' | 'signup' | 'forgot-password' | 'services' | 'about' | 'contact';

function App() {
  const [trackingCode, setTrackingCode] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<AppState>('home');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Vérifier si l'utilisateur est déjà authentifié au chargement
    const checkAuth = async () => {
      const authenticated = authService.isAuthenticated();
      setIsAuthenticated(authenticated);
      
      // Vérifier la validité du token
      if (authenticated) {
        try {
          await authService.verifyToken();
        } catch (error) {
          console.error('Token invalide:', error);
          setIsAuthenticated(false);
        }
      }
      
      setTimeout(() => setLoading(false), 600);
    };
    
    checkAuth();
  }, []);

  const handleTrack = (code: string) => {
    setLoading(true);
    setTimeout(() => {
      if (isAuthenticated) {
        // Si un code est fourni, aller directement au tracking
        if (code) {
          setTrackingCode(code);
          setCurrentPage('tracking');
        } else {
          // Sinon, afficher la page de saisie du code
          setCurrentPage('tracking-input');
        }
      } else {
        // Non authentifié, rediriger vers login
        setCurrentPage('login');
      }
      setLoading(false);
    }, 450);
  };

  const handleTrackingCodeSubmit = (code: string) => {
    setTrackingCode(code);
    setLoading(true);
    setTimeout(() => {
      setCurrentPage('tracking');
      setLoading(false);
    }, 350);
  };

  const handleReset = () => {
    setLoading(true);
    setTimeout(() => {
      setTrackingCode('');
      setCurrentPage('home');
      setLoading(false);
    }, 350);
  };

  const handleLogin = () => {
    // L'authentification est gérée par LoginPage via authService
    // On vérifie juste l'état et on redirige vers la saisie du code
    if (authService.isAuthenticated()) {
      setLoading(true);
      setTimeout(() => {
        setIsAuthenticated(true);
        setCurrentPage('tracking-input'); // Redirection vers la saisie du code
        setLoading(false);
      }, 400);
    }
  };

  const handleSignup = () => {
    // L'inscription est gérée par SignupPage via authService
    // On vérifie juste l'état et on redirige vers la saisie du code
    if (authService.isAuthenticated()) {
      setLoading(true);
      setTimeout(() => {
        setIsAuthenticated(true);
        setCurrentPage('tracking-input'); // Redirection vers la saisie du code
        setLoading(false);
      }, 400);
    }
  };

  // Fonction de déconnexion
  const handleLogout = () => {
    authService.logout();
    setIsAuthenticated(false);
    setLoading(true);
    setTimeout(() => {
      setCurrentPage('home');
      setLoading(false);
    }, 350);
  };

  // Déterminer la page active pour le Layout
  const getActivePage = (): 'home' | 'about' | 'services' | 'contact' => {
    if (currentPage === 'about' || currentPage === 'services' || currentPage === 'contact') {
      return currentPage;
    }
    return 'home';
  };

  // Fonction pour gérer la navigation depuis le Layout
  const handleNavigateFromLayout = (page: 'home' | 'about' | 'services' | 'contact') => {
    setLoading(true);
    setTimeout(() => {
      setCurrentPage(page);
      setLoading(false);
    }, 350);
  };

  // Fonction pour gérer le tracking depuis le Layout
  const handleTrackFromLayout = () => {
    handleTrack('');
  };

  // Déterminer si on doit afficher le Layout (Navbar + Footer)
  const shouldShowLayout = ['home', 'about', 'services', 'contact'].includes(currentPage);

  // Central render with animated page transitions using Framer Motion
  const pageVariants = {
    initial: { opacity: 0, y: 8 },
    enter: { opacity: 1, y: 0, transition: { duration: 0.35 } },
    exit: { opacity: 0, y: -8, transition: { duration: 0.25 } }
  };

  const renderPageContent = () => {
    switch (currentPage) {
      case 'tracking-input':
        return (
          <TrackingCodeInput
            onSubmit={handleTrackingCodeSubmit}
            onBackToHome={handleReset}
            onLogout={handleLogout}
          />
        );
      case 'tracking':
        return <TrackingResults trackingCode={trackingCode} onReset={handleReset} />;
      case 'login':
        return (
          <LoginPage
            onLogin={handleLogin}
            onSwitchToSignup={() => setCurrentPage('signup')}
            onForgotPassword={() => setCurrentPage('forgot-password')}
            onBackToHome={() => setCurrentPage('home')}
          />
        );
      case 'signup':
        return (
          <SignupPage
            onSignup={handleSignup}
            onSwitchToLogin={() => setCurrentPage('login')}
            onBackToHome={() => setCurrentPage('home')}
          />
        );
      case 'forgot-password':
        return (
          <ForgotPasswordPage
            onBackToLogin={() => setCurrentPage('login')}
            onBackToHome={() => setCurrentPage('home')}
          />
        );
      case 'services':
        return <ServicesPage onBackToHome={() => setCurrentPage('home')} />;
      case 'about':
        return <AboutPage onBackToHome={() => setCurrentPage('home')} />;
      case 'contact':
        return <ContactPage onBackToHome={() => setCurrentPage('home')} />;
      case 'home':
      default:
        return (
          <HomePage onTrack={handleTrack} onNavigate={(page) => setCurrentPage(page as AppState)} />
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <GlobalLoader visible={loading} />
      <AnimatePresence mode="wait">
        {shouldShowLayout ? (
          <Layout
            key="with-layout"
            activePage={getActivePage()}
            onNavigate={handleNavigateFromLayout}
            onTrack={handleTrackFromLayout}
          >
            <motion.div
              key={currentPage}
              initial="initial"
              animate="enter"
              exit="exit"
              variants={pageVariants}
            >
              {renderPageContent()}
            </motion.div>
          </Layout>
        ) : (
          <motion.div
            key={currentPage}
            initial="initial"
            animate="enter"
            exit="exit"
            variants={pageVariants}
            className="min-h-screen"
          >
            {renderPageContent()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;