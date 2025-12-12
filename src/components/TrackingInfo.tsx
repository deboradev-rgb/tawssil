import { motion } from 'framer-motion';
import { MapPin, Clock, CheckCircle, Truck, Package, AlertCircle } from 'lucide-react';
import { Livraison } from '../services/trackingService';

interface TrackingInfoProps {
  livraison: Livraison;
}

function TrackingInfo({ livraison }: TrackingInfoProps) {
  // Fonction pour obtenir le libellé du statut en français
  const getStatusLabel = (status: Livraison['status']) => {
    const statusLabels: Record<Livraison['status'], string> = {
      'en_attente': 'En attente',
      'prise_en_charge_ramassage': 'Prise en charge ramassage',
      'ramasse': 'Ramassé',
      'en_transit': 'En transit',
      'prise_en_charge_livraison': 'En cours de livraison',
      'livre': 'Livré',
      'annule': 'Annulé'
    };
    return statusLabels[status];
  };

  // Fonction pour obtenir la description du statut
  const getStatusDescription = (status: Livraison['status']) => {
    const descriptions: Record<Livraison['status'], string> = {
      'en_attente': 'Votre demande a été enregistrée',
      'prise_en_charge_ramassage': 'Un livreur va récupérer votre colis',
      'ramasse': 'Votre colis a été récupéré',
      'en_transit': 'Votre colis est en route',
      'prise_en_charge_livraison': 'Votre colis est en cours de livraison',
      'livre': 'Votre colis a été livré',
      'annule': 'La livraison a été annulée'
    };
    return descriptions[status];
  };

  // Fonction pour obtenir la couleur du statut
  const getStatusColor = (status: Livraison['status']) => {
    const colors: Record<Livraison['status'], { bg: string; text: string; border: string }> = {
      'en_attente': { bg: 'from-gray-50 to-gray-100', text: 'text-gray-600', border: 'border-gray-600' },
      'prise_en_charge_ramassage': { bg: 'from-blue-50 to-blue-100', text: 'text-blue-600', border: 'border-blue-600' },
      'ramasse': { bg: 'from-green-50 to-green-100', text: 'text-green-600', border: 'border-green-600' },
      'en_transit': { bg: 'from-purple-50 to-purple-100', text: 'text-purple-600', border: 'border-purple-600' },
      'prise_en_charge_livraison': { bg: 'from-orange-50 to-orange-100', text: 'text-orange-600', border: 'border-orange-600' },
      'livre': { bg: 'from-emerald-50 to-emerald-100', text: 'text-emerald-600', border: 'border-emerald-600' },
      'annule': { bg: 'from-red-50 to-red-100', text: 'text-red-600', border: 'border-red-600' }
    };
    return colors[status];
  };

  const statusColor = getStatusColor(livraison.status);

  // Calculer la progression
  const getProgressPercentage = (status: Livraison['status']) => {
    const progression: Record<Livraison['status'], number> = {
      'en_attente': 10,
      'prise_en_charge_ramassage': 25,
      'ramasse': 40,
      'en_transit': 60,
      'prise_en_charge_livraison': 80,
      'livre': 100,
      'annule': 0
    };
    return progression[status];
  };

  return (
    <div className="space-y-7">
      {/* Statut actuel – Épique */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className={`bg-gradient-to-r ${statusColor.bg} rounded-2xl p-7 border-l-6 ${statusColor.border} shadow-lg relative overflow-hidden`}
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          animate={{ x: [-100, 100] }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        />
        <div className="flex items-start relative z-10">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className={`w-14 h-14 ${livraison.status === 'annule' ? 'bg-red-600' : 'bg-blue-600'} rounded-2xl flex items-center justify-center shadow-xl mr-5`}
          >
            {livraison.status === 'annule' ? (
              <AlertCircle className="w-8 h-8 text-white" />
            ) : (
              <Truck className="w-8 h-8 text-white" />
            )}
          </motion.div>
          <div>
            <h3 className="font-bold text-gray-800 text-lg">Statut actuel</h3>
            <p className={`text-2xl font-black ${statusColor.text} mt-1`}>
              {getStatusLabel(livraison.status)}
            </p>
            <p className="text-gray-600 mt-1 flex items-center gap-2">
              {livraison.status !== 'annule' && livraison.status !== 'livre' && (
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              )}
              {getStatusDescription(livraison.status)}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Infos principales */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-2xl p-7 border border-gray-200 shadow-xl"
      >
        <div className="space-y-7">
          <div className="flex items-start">
            <div className="w-12 h-12 bg-gradient-to-br from-[#f44d0b] to-[#e3440a] rounded-xl flex items-center justify-center shadow-lg mr-5">
              <MapPin className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-gray-800">Localisation</h3>
              <p className="text-xl font-semibold text-gray-900">
                {livraison.status === 'livre' || livraison.status === 'prise_en_charge_livraison'
                  ? livraison.demande_livraison?.addresse_delivery || 'En route'
                  : livraison.demande_livraison?.addresse_depot || 'En attente'}
              </p>
              <p className="text-gray-500">
                {livraison.status === 'en_attente' && 'En attente de prise en charge'}
                {livraison.status === 'prise_en_charge_ramassage' && 'Ramassage en cours'}
                {livraison.status === 'ramasse' && 'Colis récupéré'}
                {livraison.status === 'en_transit' && 'En transit vers la destination'}
                {livraison.status === 'prise_en_charge_livraison' && 'Livraison en cours'}
                {livraison.status === 'livre' && 'Livraison terminée'}
                {livraison.status === 'annule' && 'Livraison annulée'}
              </p>
            </div>
          </div>

          {livraison.date_livraison && (
            <div className="flex items-start">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg mr-5">
                <Clock className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">
                  {livraison.status === 'livre' ? 'Livré le' : 'Livraison prévue'}
                </h3>
                <p className="text-xl font-semibold text-gray-900">
                  {new Date(livraison.date_livraison).toLocaleDateString('fr-FR', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
                <p className="text-gray-600">
                  {new Date(livraison.date_livraison).toLocaleTimeString('fr-FR', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
            </div>
          )}

          <div className="flex items-start">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg mr-5">
              <CheckCircle className="w-7 h-7 text-white" />
            </div>
            <div className="flex-grow">
              <h3 className="font-bold text-gray-800 mb-3">Progression</h3>
              <div className="relative">
                <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${getProgressPercentage(livraison.status)}%` }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-green-500 to-emerald-600 relative"
                  >
                    <motion.div
                      className="absolute inset-0 bg-white/30"
                      animate={{ x: [-20, 100] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </motion.div>
                </div>
                <p className="text-right mt-2 text-lg font-bold text-green-600">
                  {getProgressPercentage(livraison.status)}% complété
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Infos complémentaires */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-br from-gray-50 to-orange-50 rounded-2xl p-7 border border-orange-100"
      >
        <h3 className="font-bold text-gray-800 mb-5 flex items-center gap-3">
          <Package className="w-6 h-6 text-[#f44d0b]" />
          Détails du colis
        </h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          {(() => {
            const colis = livraison.demande_livraison?.colis;
            const details = [
              { 
                label: "Poids", 
                value: colis?.poids ? `${colis.poids} kg` : "N/A" 
              },
              { 
                label: "Type", 
                value: colis?.colis_type || "Standard" 
              },
              { 
                label: "Origine", 
                value: livraison.demande_livraison?.addresse_depot || "N/A" 
              },
              { 
                label: "Destination", 
                value: livraison.demande_livraison?.addresse_delivery || "N/A" 
              },
            ];

            return details.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 + i * 0.1 }}
                className="bg-white/70 rounded-xl p-4 text-center shadow-sm"
              >
                <p className="text-gray-600">{item.label}</p>
                <p className="font-bold text-gray-900 text-lg mt-1">{item.value}</p>
              </motion.div>
            ));
          })()}
        </div>

        {/* Adresses détaillées */}
        {(livraison.demande_livraison?.addresse_depot || livraison.demande_livraison?.addresse_delivery) && (
          <div className="mt-6 space-y-3 pt-6 border-t border-orange-200">
            {livraison.demande_livraison?.addresse_depot && (
              <div>
                <p className="text-xs text-gray-600 font-medium">Adresse de ramassage</p>
                <p className="text-sm font-semibold text-gray-900">
                  {livraison.demande_livraison.addresse_depot}
                </p>
              </div>
            )}
            {livraison.demande_livraison?.addresse_delivery && (
              <div>
                <p className="text-xs text-gray-600 font-medium">Adresse de livraison</p>
                <p className="text-sm font-semibold text-gray-900">
                  {livraison.demande_livraison.addresse_delivery}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Informations client et destinataire */}
        {livraison.destinataire && (
          <div className="mt-6 pt-6 border-t border-orange-200">
            <p className="text-xs text-gray-600 font-medium mb-2">Destinataire</p>
            <div className="bg-white/70 rounded-xl p-4">
              <p className="font-bold text-gray-900">
                {livraison.destinataire.nom} {livraison.destinataire.prenom}
              </p>
              {livraison.destinataire.telephone && (
                <p className="text-sm text-gray-600 mt-1">
                  📞 {livraison.destinataire.telephone}
                </p>
              )}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default TrackingInfo;