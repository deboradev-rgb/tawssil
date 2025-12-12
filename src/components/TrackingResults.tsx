import { ArrowLeft, MapPin, Clock, Package, Truck, Home, Sparkles, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import MotionSection from './ui/MotionSection';
import MotionButton from './ui/MotionButton';
import TrackingMap from './TrackingMap';
import TrackingInfo from './TrackingInfo';
import trackingService, { Livraison } from '../services/trackingService';

interface TrackingResultsProps {
  trackingCode: string;
  onReset: () => void;
}

function TrackingResults({ trackingCode, onReset }: TrackingResultsProps) {
  const [livraison, setLivraison] = useState<Livraison | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLivraisonData = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await trackingService.searchByTrackingCode(trackingCode);
        
        if (!data) {
          setError('Aucune livraison trouvée avec ce code de suivi');
        } else {
          setLivraison(data);
        }
      } catch (err: any) {
        console.error('Erreur lors de la récupération des données:', err);
        setError(err.response?.data?.message || 'Erreur lors de la récupération des données');
      } finally {
        setLoading(false);
      }
    };

    fetchLivraisonData();
  }, [trackingCode]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-[#f44d0b] border-t-transparent rounded-full mx-auto mb-4"
          />
          <p className="text-xl font-bold text-gray-700">Recherche de votre colis...</p>
        </div>
      </div>
    );
  }

  if (error || !livraison) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center"
        >
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Colis introuvable</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <MotionButton
            onClick={onReset}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-gradient-to-r from-[#f44d0b] to-[#e3440a] text-white rounded-xl font-bold"
          >
            Réessayer
          </MotionButton>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 relative overflow-hidden">

      {/* Particules subtiles qui flottent */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(14)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 bg-[#f44d0b]/20 rounded-full blur-sm"
            initial={{ x: Math.random() * window.innerWidth, y: window.innerHeight + 50 }}
            animate={{ y: -100 }}
            transition={{
              duration: 15 + Math.random() * 20,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 8,
            }}
          />
        ))}
      </div>

      {/* Navigation animée */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
        className="relative bg-white/90 backdrop-blur-xl border-b border-orange-100 shadow-xl z-50"
      >
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center space-x-4"
            >
              <div className="bg-gradient-to-br from-[#f44d0b] to-[#e3440a] p-3.5 rounded-2xl shadow-2xl">
                <Package className="w-8 h-8 text-white" />
              </div>
              <span className="text-3xl font-black bg-gradient-to-r from-[#246475] via-[#f44d0b] to-[#e3440a] bg-clip-text text-transparent">
                Tawssil
              </span>
            </motion.div>

            <MotionButton
              onClick={onReset}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-3 px-7 py-4 bg-white rounded-2xl shadow-lg hover:shadow-2xl border border-orange-100 font-bold text-gray-700 hover:text-[#f44d0b] transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
              Nouvelle recherche
            </MotionButton>
          </div>
        </div>
      </motion.nav>

      {/* Contenu principal */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="bg-white/95 backdrop-blur-2xl rounded-3xl shadow-2xl border border-orange-100 overflow-hidden"
        >
          {/* Header ultra stylé */}
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-r from-[#f44d0b] via-[#ff5a1f] to-[#e3440a] text-white px-10 py-10 relative overflow-hidden rounded-t-3xl"
          >
            <motion.div
              className="absolute inset-0 bg-white/10"
              animate={{ x: [-150, 150] }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
            <div className="relative flex flex-col lg:flex-row items-center justify-between gap-6">
              <div>
                <motion.h1
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-4xl lg:text-5xl font-black flex items-center gap-4"
                >
                  Suivi en temps réel
                  <Sparkles className="w-rotate-12 text-yellow-200 animate-pulse" size={48} />
                </motion.h1>
                <p className="text-orange-100 text-lg mt-2">Votre colis est en mouvement</p>
              </div>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
                className="text-right"
              >
                <p className="text-orange-200 text-sm font-medium">Code de suivi</p>
                <p className="text-3xl lg:text-4xl font-black tracking-wider mt-1">{trackingCode}</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Contenu */}
          <div className="p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
              {/* Map */}
              <motion.div
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
                className="order-2 lg:order-1"
              >
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                  <MapPin className="w-8 h-8 text-[#f44d0b]" />
                  Localisation en direct
                </h3>
                <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-orange-100">
                  <TrackingMap livraison={livraison} />
                </div>
              </motion.div>

              {/* Infos + Livreur */}
              <div className="space-y-8 order-1 lg:order-2">
                <motion.div
                  initial={{ opacity: 0, x: 60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  viewport={{ once: true }}
                >
                  <TrackingInfo livraison={livraison} />
                </motion.div>

                {/* Livreur */}
                {(livraison.livreur_distributeur || livraison.livreur_ramasseur) && (
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
                    className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-200 shadow-xl"
                  >
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-2xl">
                        <Truck className="w-9 h-9 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-blue-900">
                          {livraison.status === 'prise_en_charge_ramassage' || livraison.status === 'ramasse' 
                            ? 'Livreur Ramasseur' 
                            : 'Livreur Distributeur'}
                        </h3>
                        <p className="text-green-600 font-bold flex items-center gap-2">
                          <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                          {livraison.status === 'livre' ? 'Livré' : 'En route'}
                        </p>
                      </div>
                    </div>
                    <div className="space-y-4 text-gray-700">
                      {(() => {
                        const livreur = livraison.status === 'prise_en_charge_ramassage' || livraison.status === 'ramasse' 
                          ? livraison.livreur_ramasseur 
                          : livraison.livreur_distributeur;
                        
                        return livreur ? (
                          <>
                            <div className="flex justify-between text-lg">
                              <span className="font-medium">Nom :</span> 
                              <strong>{livreur.nom} {livreur.prenom}</strong>
                            </div>
                            {livreur.telephone && (
                              <div className="flex justify-between text-lg">
                                <span className="font-medium">Téléphone :</span> 
                                <strong>{livreur.telephone}</strong>
                              </div>
                            )}
                            {livreur.email && (
                              <div className="flex justify-between text-lg">
                                <span className="font-medium">Email :</span> 
                                <strong className="text-sm">{livreur.email}</strong>
                              </div>
                            )}
                          </>
                        ) : (
                          <p className="text-gray-500 italic">Informations non disponibles</p>
                        );
                      })()}
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Historique animé */}
            <MotionSection className="border-t-2 border-dashed border-orange-200 pt-10">
              <motion.h3
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-3xl font-black text-gray-900 mb-10 flex items-center gap-4"
              >
                <Clock className="w-9 h-9 text-[#f44d0b]" />
                Historique de livraison
              </motion.h3>

              <div className="space-y-6">
                {(() => {
                  const getStatusInfo = (status: Livraison['status']) => {
                    const statusMap = {
                      'en_attente': { 
                        icon: Package, 
                        color: 'bg-gray-500', 
                        title: 'En attente', 
                        desc: 'Votre demande a été enregistrée',
                        time: livraison.date_ramassage || 'En attente'
                      },
                      'prise_en_charge_ramassage': { 
                        icon: Truck, 
                        color: 'bg-blue-600', 
                        title: 'Prise en charge ramassage', 
                        desc: 'Un livreur a été assigné pour ramasser votre colis',
                        time: livraison.date_ramassage || 'Aujourd\'hui'
                      },
                      'ramasse': { 
                        icon: MapPin, 
                        color: 'bg-green-500', 
                        title: 'Colis ramassé', 
                        desc: livraison.demande_livraison?.addresse_depot || 'Colis ramassé avec succès',
                        time: livraison.date_ramassage || 'Aujourd\'hui'
                      },
                      'en_transit': { 
                        icon: Truck, 
                        color: 'bg-purple-600', 
                        title: 'En transit', 
                        desc: 'Votre colis est en route vers sa destination',
                        time: 'En cours'
                      },
                      'prise_en_charge_livraison': { 
                        icon: Truck, 
                        color: 'bg-orange-600', 
                        title: 'Prise en charge livraison', 
                        desc: 'Un livreur est en route pour livrer votre colis',
                        time: livraison.date_livraison || 'Aujourd\'hui'
                      },
                      'livre': { 
                        icon: Home, 
                        color: 'bg-gradient-to-br from-green-500 to-emerald-600', 
                        title: 'Livré', 
                        desc: livraison.demande_livraison?.addresse_delivery || 'Colis livré avec succès',
                        time: livraison.date_livraison || 'Aujourd\'hui'
                      },
                      'annule': { 
                        icon: AlertCircle, 
                        color: 'bg-red-500', 
                        title: 'Annulé', 
                        desc: 'La livraison a été annulée',
                        time: 'Annulé'
                      }
                    };
                    return statusMap[status];
                  };

                  // Créer l'historique basé sur le statut actuel
                  const statusOrder: Livraison['status'][] = [
                    'en_attente',
                    'prise_en_charge_ramassage',
                    'ramasse',
                    'en_transit',
                    'prise_en_charge_livraison',
                    'livre'
                  ];

                  const currentStatusIndex = statusOrder.indexOf(livraison.status);
                  const steps = statusOrder
                    .slice(0, currentStatusIndex + 1)
                    .map(status => ({
                      ...getStatusInfo(status),
                      current: status === livraison.status
                    }))
                    .reverse();

                  return steps.map((step, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.15, duration: 0.7 }}
                    viewport={{ once: true }}
                    className={`flex items-center p-6 rounded-2xl border ${step.current ? 'bg-gradient-to-r from-orange-50 to-amber-50 border-orange-300 shadow-xl' : 'bg-gray-50 border-gray-200'} transition-all hover:shadow-2xl`}
                  >
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: step.current ? 360 : 15 }}
                      transition={{ duration: 0.6 }}
                      className={`w-14 h-14 ${step.color} rounded-2xl flex items-center justify-center shadow-xl`}
                    >
                      <step.icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <div className="ml-6 flex-grow">
                      <p className={`font-bold text-lg ${step.current ? 'text-[#f44d0b]' : 'text-gray-800'}`}>{step.title}</p>
                      <p className="text-gray-600">{step.desc}</p>
                      <p className={`text-sm font-bold mt-2 ${step.current ? 'text-[#f44d0b]' : 'text-gray-500'}`}>
                        {step.time}
                      </p>
                    </div>
                    {step.current && (
                      <motion.div
                        animate={{ scale: [1, 1.4, 1] }}
                        transition={{ duration: 1.8, repeat: Infinity }}
                        className="w-4 h-4 bg-[#f44d0b] rounded-full shadow-lg"
                      />
                    )}
                  </motion.div>
                  ));
                })()}
                
                {/* Commentaires s'il y en a */}
                {livraison.commentaires && livraison.commentaires.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="mt-8 bg-amber-50 rounded-2xl p-6 border border-amber-200"
                  >
                    <h4 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
                      <Package className="w-5 h-5 text-[#f44d0b]" />
                      Commentaires
                    </h4>
                    <div className="space-y-3">
                      {livraison.commentaires.map((commentaire, idx) => (
                        <div key={idx} className="bg-white p-4 rounded-xl shadow-sm">
                          <p className="text-gray-700">{commentaire.contenu}</p>
                          <p className="text-xs text-gray-500 mt-2">
                            {new Date(commentaire.created_at).toLocaleString('fr-FR')}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
            </MotionSection>
          </div>
        </motion.div>
      </div>

      {/* Badge LIVE flottant */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2 }}
        className="fixed bottom-8 right-8 bg-gradient-to-r from-[#f44d0b] to-[#e3440a] text-white px-8 py-4 rounded-full shadow-2xl font-bold text-lg flex items-center gap-3 z-50"
      >
        <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 2, repeat: Infinity }} className="w-3 h-3 bg-white rounded-full" />
        Suivi en direct
      </motion.div>
    </div>
  );
}

export default TrackingResults;