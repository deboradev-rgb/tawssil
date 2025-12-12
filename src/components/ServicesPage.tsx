import { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, Truck, Clock, Shield, Globe, Headphones, ArrowRight, Star, CheckCircle, Zap, MapPin, Users, Award, Calculator, Map, Scale, DollarSign, Send, X, Navigation, Target, Crosshair } from 'lucide-react';

interface ServicesPageProps {
  onBackToHome: () => void;
}

interface Address {
  id: number;
  name: string;
  fullAddress: string;
  x: string;
  y: string;
  type: 'city' | 'landmark' | 'district';
}

export default function ServicesPage({ onBackToHome }: ServicesPageProps) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  
  // État pour le simulateur intelligent
  const [calculatorState, setCalculatorState] = useState({
    fromAddress: '',
    toAddress: '',
    weight: '',
    price: '0 DA',
    isCalculating: false,
    showQuote: false,
    quoteDetails: '',
    showTarifs: true
  });

  // Nouvel état pour la carte
  const [mapState, setMapState] = useState({
    isMapOpen: false,
    mapType: 'from' as 'from' | 'to',
    selectedAddress: '',
    searchQuery: '',
    userLocation: null as Address | null,
    mapClickPosition: null as Address | null,
    isLocating: false
  });

  // Liste des adresses avec noms réels (Alger et environs)
  const [addresses] = useState<Address[]>([
    { id: 1, name: 'Alger Centre', fullAddress: 'Place des Martyrs, Alger Centre, Alger', x: '30%', y: '40%', type: 'city' },
    { id: 2, name: 'Bab Ezzouar', fullAddress: 'Bab Ezzouar, Alger', x: '60%', y: '35%', type: 'district' },
    { id: 3, name: 'Hydra', fullAddress: 'Hydra, Alger', x: '55%', y: '65%', type: 'district' },
    { id: 4, name: 'El Biar', fullAddress: 'El Biar, Alger', x: '45%', y: '45%', type: 'district' },
    { id: 5, name: 'Kouba', fullAddress: 'Kouba, Alger', x: '35%', y: '50%', type: 'district' },
    { id: 6, name: 'Bordj El Kiffan', fullAddress: 'Bordj El Kiffan, Alger', x: '50%', y: '30%', type: 'city' },
    { id: 7, name: 'Oued Smar', fullAddress: 'Oued Smar, Alger', x: '70%', y: '50%', type: 'district' },
    { id: 8, name: 'Sidi Yahia', fullAddress: 'Sidi Yahia, Alger', x: '40%', y: '60%', type: 'district' },
    { id: 9, name: 'Boumerdès', fullAddress: 'Centre Ville, Boumerdès', x: '20%', y: '70%', type: 'city' },
    { id: 10, name: 'Blida', fullAddress: 'Blida Centre', x: '65%', y: '75%', type: 'city' },
    { id: 11, name: 'Tizi Ouzou', fullAddress: 'Tizi Ouzou Centre', x: '15%', y: '60%', type: 'city' },
    { id: 12, name: 'Bouzareah', fullAddress: 'Bouzareah, Alger', x: '40%', y: '35%', type: 'district' },
    { id: 13, name: 'El Harrach', fullAddress: 'El Harrach, Alger', x: '55%', y: '45%', type: 'district' },
    { id: 14, name: 'Dar El Beïda', fullAddress: 'Dar El Beïda, Alger', x: '65%', y: '40%', type: 'district' },
    { id: 15, name: 'Rouïba', fullAddress: 'Rouïba, Alger', x: '75%', y: '45%', type: 'city' },
    { id: 16, name: 'Tipaza', fullAddress: 'Tipaza Centre', x: '10%', y: '80%', type: 'city' },
    { id: 17, name: 'Aïn Benian', fullAddress: 'Aïn Benian, Alger', x: '25%', y: '30%', type: 'district' },
    { id: 18, name: 'Chéraga', fullAddress: 'Chéraga, Alger', x: '35%', y: '40%', type: 'district' },
    { id: 19, name: 'Dely Ibrahim', fullAddress: 'Dely Ibrahim, Alger', x: '38%', y: '42%', type: 'district' },
    { id: 20, name: 'Birkhadem', fullAddress: 'Birkhadem, Alger', x: '48%', y: '50%', type: 'district' },
  ]);

  // Tarifs standards (0-10kg)
  const standardPrices = [
    { min: 0, max: 1, price: '150 DA' },
    { min: 1, max: 3, price: '250 DA' },
    { min: 3, max: 5, price: '350 DA' },
    { min: 5, max: 10, price: '500 DA' }
  ];

  // Fonction pour obtenir la position actuelle de l'utilisateur
  const getUserLocation = () => {
    if (!navigator.geolocation) {
      alert("La géolocalisation n'est pas supportée par votre navigateur");
      return;
    }

    setMapState(prev => ({ ...prev, isLocating: true }));

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        
        // Trouver l'adresse la plus proche basée sur la position
        const nearestAddress = findNearestAddress(latitude, longitude);
        
        setMapState(prev => ({
          ...prev,
          userLocation: nearestAddress,
          selectedAddress: nearestAddress.fullAddress,
          searchQuery: nearestAddress.fullAddress,
          isLocating: false
        }));

        console.log('Position obtenue et adresse trouvée:', nearestAddress.name);
      },
      (error) => {
        console.error('Erreur de géolocalisation:', error);
        setMapState(prev => ({ ...prev, isLocating: false }));
        
        // Utiliser Alger Centre comme position par défaut
        const defaultAddress = addresses[0];
        setMapState(prev => ({
          ...prev,
          userLocation: defaultAddress,
          selectedAddress: defaultAddress.fullAddress,
          searchQuery: defaultAddress.fullAddress
        }));
        
        alert("Impossible d'obtenir votre position. Utilisation d'Alger Centre par défaut.");
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0
      }
    );
  };

  // Fonction pour trouver l'adresse la plus proche des coordonnées GPS
  const findNearestAddress = (lat: number, lng: number): Address => {
    // Simulation simple - dans une vraie application, utiliseriez une API de géocodage inversé
    // Pour cette démo, retournons une adresse aléatoire proche
    const randomIndex = Math.floor(Math.random() * 5); // Prendre une des 5 premières adresses
    return {
      ...addresses[randomIndex],
      name: `Votre position (${addresses[randomIndex].name})`,
      fullAddress: `Position actuelle - ${addresses[randomIndex].fullAddress}`
    };
  };

  // Fonction pour gérer le clic sur la carte
  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    // Trouver l'adresse la plus proche du clic
    const nearestAddress = findAddressAtPosition(x, y);
    
    if (nearestAddress) {
      setMapState(prev => ({
        ...prev,
        mapClickPosition: nearestAddress,
        selectedAddress: nearestAddress.fullAddress,
        searchQuery: nearestAddress.fullAddress
      }));
    } else {
      // Si aucune adresse proche, créer une adresse générique avec nom descriptif
      const newAddress: Address = {
        id: Date.now(),
        name: getAreaName(x, y),
        fullAddress: getAreaName(x, y),
        x: `${x}%`,
        y: `${y}%`,
        type: 'district'
      };
      
      setMapState(prev => ({
        ...prev,
        mapClickPosition: newAddress,
        selectedAddress: newAddress.fullAddress,
        searchQuery: newAddress.fullAddress
      }));
    }
  };

  // Fonction pour trouver l'adresse à une position donnée
  const findAddressAtPosition = (x: number, y: number): Address | null => {
    let closestAddress: Address | null = null;
    let minDistance = 8; // Distance maximale en pourcentage pour considérer comme proche

    addresses.forEach(address => {
      const addressX = parseFloat(address.x);
      const addressY = parseFloat(address.y);
      const distance = Math.sqrt(
        Math.pow(addressX - x, 2) + Math.pow(addressY - y, 2)
      );

      if (distance < minDistance) {
        minDistance = distance;
        closestAddress = address;
      }
    });

    return closestAddress;
  };

  // Fonction pour générer un nom d'area basé sur la position
  const getAreaName = (x: number, y: number): string => {
    // Zones prédéfinies basées sur les coordonnées
    if (x > 25 && x < 35 && y > 35 && y < 45) return 'Zone Centre-Alger';
    if (x > 55 && x < 65 && y > 40 && y < 50) return 'Zone Est-Alger';
    if (x > 45 && x < 55 && y > 55 && y < 65) return 'Zone Sud-Alger';
    if (x > 15 && x < 25 && y > 65 && y < 75) return 'Zone Nord-Côtière';
    
    // Génération d'un nom basé sur la région
    const regions = ['Quartier Résidentiel', 'Zone Commerciale', 'Secteur Urbain', 'Arrondissement'];
    const suffixes = ['Nord', 'Sud', 'Est', 'Ouest', 'Central'];
    
    const region = regions[Math.floor(Math.random() * regions.length)];
    const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
    
    return `${region} ${suffix}`;
  };

  // Fonction pour ouvrir la carte de sélection
  const openMapSelector = (type: 'from' | 'to') => {
    setMapState({
      isMapOpen: true,
      mapType: type,
      selectedAddress: type === 'from' ? calculatorState.fromAddress : calculatorState.toAddress,
      searchQuery: '',
      userLocation: null,
      mapClickPosition: null,
      isLocating: false
    });
  };

  // Fonction pour fermer la carte
  const closeMapSelector = () => {
    setMapState(prev => ({
      ...prev,
      isMapOpen: false
    }));
  };

  // Fonction pour sélectionner une adresse depuis la carte
  const selectAddressFromMap = (address: string) => {
    if (mapState.mapType === 'from') {
      setCalculatorState(prev => ({
        ...prev,
        fromAddress: address
      }));
    } else {
      setCalculatorState(prev => ({
        ...prev,
        toAddress: address
      }));
    }
    
    // Fermer la carte après sélection
    closeMapSelector();
  };

  // Fonction pour confirmer la sélection depuis la carte
  const confirmSelection = () => {
    if (mapState.selectedAddress) {
      selectAddressFromMap(mapState.selectedAddress);
    } else {
      alert("Veuillez sélectionner une adresse d'abord");
    }
  };

  // Fonction pour gérer la recherche d'adresse
  const handleAddressSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setMapState(prev => ({
      ...prev,
      searchQuery: query,
      selectedAddress: query
    }));
  };

  // Fonction pour calculer le tarif
  const calculatePrice = () => {
    if (!calculatorState.fromAddress || !calculatorState.toAddress || !calculatorState.weight) {
      alert('Veuillez remplir tous les champs');
      return;
    }

    const weight = parseFloat(calculatorState.weight);
    
    setCalculatorState(prev => ({
      ...prev,
      isCalculating: true,
      showQuote: false
    }));

    // Simulation de calcul avec délai
    setTimeout(() => {
      let price = 0;
      let details = '';

      if (weight <= 10) {
        // Prix standard selon les tranches
        for (const range of standardPrices) {
          if (weight > range.min && weight <= range.max) {
            price = parseInt(range.price);
            details = `Colis de ${weight}kg : ${range.price}`;
            break;
          }
        }
      } else {
        // Supplément de 50 DA par kg supplémentaire
        const extraWeight = weight - 10;
        const extraPrice = extraWeight * 50;
        const basePrice = 500; // Prix pour 10kg
        price = basePrice + extraPrice;
        details = `Colis de ${weight}kg (10kg + ${extraWeight}kg supplémentaire) : 500 DA + ${extraPrice} DA`;
      }

      setCalculatorState(prev => ({
        ...prev,
        price: `${price} DA`,
        isCalculating: false,
        showQuote: weight > 10,
        quoteDetails: weight > 10 ? details : '',
        showTarifs: false
      }));
    }, 1500);
  };

  // Réinitialiser le formulaire
  const resetCalculator = () => {
    setCalculatorState({
      fromAddress: '',
      toAddress: '',
      weight: '',
      price: '0 DA',
      isCalculating: false,
      showQuote: false,
      quoteDetails: '',
      showTarifs: true
    });
  };

  // Composant de la carte modale
  const MapModal = () => {
    if (!mapState.isMapOpen) return null;

    // Filtrer les adresses basées sur la recherche
    const filteredAddresses = addresses.filter(addr =>
      addr.name.toLowerCase().includes(mapState.searchQuery.toLowerCase()) ||
      addr.fullAddress.toLowerCase().includes(mapState.searchQuery.toLowerCase())
    );

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        onClick={closeMapSelector}
      >
        <motion.div
          initial={{ scale: 0.9, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          className="relative w-full max-w-5xl h-[85vh] bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* En-tête de la carte */}
          <div className="bg-gradient-to-r from-[#246475] to-[#1a4a5a] p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <Map className="w-8 h-8 text-white" />
                <div>
                  <h2 className="text-2xl font-bold text-white">
                    Sélectionnez l'adresse {mapState.mapType === 'from' ? 'de départ' : 'de destination'}
                  </h2>
                  <p className="text-white/80 text-sm mt-1">
                    Cliquez sur la carte ou sélectionnez une adresse dans la liste
                  </p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={closeMapSelector}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <X className="w-6 h-6 text-white" />
              </motion.button>
            </div>

            {/* Barre de recherche et boutons d'action */}
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={mapState.searchQuery}
                  onChange={handleAddressSearch}
                  placeholder="Rechercher une ville, quartier ou adresse..."
                  className="w-full p-4 pl-12 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#f44d0b]"
                />
                <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-white/50" />
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={getUserLocation}
                disabled={mapState.isLocating}
                className="flex items-center space-x-2 px-6 py-4 bg-[#f44d0b] text-white rounded-2xl font-medium hover:bg-[#e3440a] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {mapState.isLocating ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                    />
                    <span>Localisation...</span>
                  </>
                ) : (
                  <>
                    <Navigation className="w-5 h-5" />
                    <span>Ma position</span>
                  </>
                )}
              </motion.button>
            </div>
          </div>

          {/* Contenu principal */}
          <div className="flex-1 flex overflow-hidden">
            {/* Carte */}
            <div className="flex-1 relative">
              <div 
                className="w-full h-full bg-gradient-to-br from-blue-50 to-blue-100 relative cursor-crosshair overflow-hidden"
                style={{
                  backgroundImage: 'url("https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&w=2070&q=80")',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
                onClick={handleMapClick}
              >
                {/* Instruction de clic */}
                <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm text-white px-4 py-2 rounded-xl">
                  <div className="flex items-center space-x-2">
                    <Crosshair className="w-4 h-4" />
                    <span className="text-sm">Cliquez sur la carte pour sélectionner une zone</span>
                  </div>
                </div>

                {/* Légende */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl p-3 shadow-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-3 h-3 bg-[#246475] rounded-full"></div>
                    <span className="text-xs text-gray-700">Ville</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-[#f44d0b] rounded-full"></div>
                    <span className="text-xs text-gray-700">Quartier</span>
                  </div>
                </div>

                {/* Points d'adresses sur la carte */}
                {addresses.map((address) => (
                  <motion.button
                    key={address.id}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: address.id * 0.02 }}
                    whileHover={{ scale: 1.3 }}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                    style={{ left: address.x, top: address.y }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setMapState(prev => ({
                        ...prev,
                        selectedAddress: address.fullAddress,
                        searchQuery: address.fullAddress,
                        mapClickPosition: address
                      }));
                    }}
                  >
                    <div className="relative">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg ${mapState.selectedAddress === address.fullAddress ? 'bg-[#f44d0b] ring-4 ring-[#f44d0b]/30' : address.type === 'city' ? 'bg-[#246475]' : 'bg-[#e3440a]'}`}>
                        {address.type === 'city' ? (
                          <MapPin className="w-6 h-6 text-white" />
                        ) : (
                          <div className="w-4 h-4 bg-white rounded-full"></div>
                        )}
                      </div>
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-3 px-3 py-2 bg-white rounded-xl shadow-xl whitespace-nowrap z-10">
                        <span className="text-sm font-medium text-gray-900">{address.name}</span>
                        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white rotate-45"></div>
                      </div>
                    </div>
                  </motion.button>
                ))}

                {/* Position de l'utilisateur */}
                {mapState.userLocation && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2"
                    style={{ left: mapState.userLocation.x, top: mapState.userLocation.y }}
                  >
                    <div className="relative">
                      <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-lg ring-4 ring-green-500/30">
                        <Target className="w-7 h-7 text-white" />
                      </div>
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-3 px-3 py-2 bg-white rounded-xl shadow-xl whitespace-nowrap z-10 max-w-xs">
                        <span className="text-sm font-medium text-gray-900 break-words">
                          {mapState.userLocation.name}
                        </span>
                        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white rotate-45"></div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Point de clic sur la carte */}
                {mapState.mapClickPosition && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2"
                    style={{ left: mapState.mapClickPosition.x, top: mapState.mapClickPosition.y }}
                  >
                    <div className="relative">
                      <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center shadow-lg ring-4 ring-purple-600/30">
                        <div className="w-4 h-4 bg-white rounded-full"></div>
                      </div>
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-3 px-3 py-2 bg-white rounded-xl shadow-xl whitespace-nowrap z-10 max-w-xs">
                        <span className="text-sm font-medium text-gray-900 break-words">
                          {mapState.mapClickPosition.name}
                        </span>
                        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white rotate-45"></div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Panneau latéral avec suggestions et confirmation */}
            <div className="w-96 border-l border-gray-200 flex flex-col">
              {/* Adresse sélectionnée */}
              <div className="p-6 border-b border-gray-200">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center">
                  <MapPin className="w-5 h-5 text-[#246475] mr-2" />
                  Adresse sélectionnée
                </h3>
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 min-h-[80px]">
                  {mapState.selectedAddress ? (
                    <div className="flex items-start space-x-3">
                      <div className={`w-3 h-3 mt-2 rounded-full ${mapState.userLocation ? 'bg-green-500' : mapState.mapClickPosition ? 'bg-purple-600' : 'bg-[#246475]'}`}></div>
                      <div>
                        <p className="text-gray-700 font-medium break-words">
                          {mapState.selectedAddress}
                        </p>
                        <p className="text-gray-500 text-sm mt-1">
                          {mapState.userLocation ? 'Position actuelle' : 
                           mapState.mapClickPosition ? 'Sélection sur carte' : 'Adresse prédéfinie'}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <p className="text-gray-500 italic">Aucune adresse sélectionnée</p>
                    </div>
                  )}
                </div>
                
                <motion.button
                  onClick={confirmSelection}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={!mapState.selectedAddress}
                  className="w-full mt-4 bg-gradient-to-r from-[#246475] to-[#1a4a5a] text-white py-4 rounded-2xl font-bold disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                >
                  Utiliser cette adresse
                </motion.button>
              </div>

              {/* Suggestions d'adresses */}
              <div className="flex-1 overflow-hidden flex flex-col">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-gray-900">Adresses disponibles</h3>
                    <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                      {filteredAddresses.length} résultats
                    </span>
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto p-6 pt-0">
                  {filteredAddresses.length > 0 ? (
                    <div className="space-y-3">
                      {filteredAddresses.map((address) => (
                        <motion.button
                          key={address.id}
                          whileHover={{ x: 5 }}
                          onClick={() => {
                            setMapState(prev => ({
                              ...prev,
                              selectedAddress: address.fullAddress,
                              searchQuery: address.fullAddress,
                              mapClickPosition: address
                            }));
                          }}
                          className={`w-full text-left p-4 rounded-xl transition-all border ${mapState.selectedAddress === address.fullAddress ? 'border-[#246475] bg-blue-50' : 'border-gray-200 hover:border-[#246475] hover:bg-gray-50'}`}
                        >
                          <div className="flex items-start space-x-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${address.type === 'city' ? 'bg-[#246475]' : 'bg-[#e3440a]'}`}>
                              <MapPin className="w-4 h-4 text-white" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <span className={`font-medium truncate ${mapState.selectedAddress === address.fullAddress ? 'text-[#246475]' : 'text-gray-900'}`}>
                                  {address.name}
                                </span>
                                <span className={`text-xs px-2 py-1 rounded-full ${address.type === 'city' ? 'bg-blue-100 text-blue-800' : 'bg-orange-100 text-orange-800'}`}>
                                  {address.type === 'city' ? 'Ville' : 'Quartier'}
                                </span>
                              </div>
                              <p className="text-sm text-gray-600 truncate mt-1">{address.fullAddress}</p>
                            </div>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-center p-4">
                      <MapPin className="w-12 h-12 text-gray-300 mb-3" />
                      <p className="text-gray-500 font-medium">Aucune adresse trouvée</p>
                      <p className="text-gray-400 text-sm mt-1">Essayez un autre terme de recherche</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  };

  // Particules subtiles
  const ParticlesBackground = () => (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-[#f44d0b]/20 rounded-full blur-md"
          initial={{ x: Math.random() * window.innerWidth, y: window.innerHeight + 50 }}
          animate={{ y: -200 }}
          transition={{
            duration: Math.random() * 30 + 30,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 10,
          }}
        />
      ))}
    </div>
  );

  // Vague douce en bas du hero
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

  const stats = [
    { number: "0K+", label: "Colis livrés", icon: Package, color: "#f44d0b" },
    { number: "0%", label: "Satisfaction client", icon: Star, color: "#246475" },
    { number: "24h", label: "Délai moyen", icon: Clock, color: "#f44d0b" },
  ];

  const features = [
    { icon: Zap, title: "Rapidité", description: "Livraison express dans les plus brefs délais" },
    { icon: Shield, title: "Sécurité", description: "Vos colis entre de bonnes mains" },
    { icon: Users, title: "Support", description: "Équipe dédiée à votre service" },
    { icon: Award, title: "Qualité", description: "Service premium garanti" }
  ];

  return (
    <>
      <ParticlesBackground />
      <MapModal />

      <div className="relative bg-gradient-to-b from-slate-50 to-white">
        {/* HERO avec image 032-5.jpg */}
        <section className="relative pt-12 pb-20 min-h-screen flex items-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ 
              backgroundImage: 'url("https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?auto=format&fit=crop&w=2070&q=80")',
              transform: 'scale(1.4)',
              backgroundPosition: 'center 25%'
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70" />
          </div>
          <WaveBottom />

          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            className="relative z-10 max-w-7xl mx-auto px-4"
          >
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
              {/* Texte à gauche */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9 }}
                className="text-white lg:w-1/2"
              >
                <motion.div 
                  initial={{ scale: 0 }} 
                  animate={{ scale: 1 }} 
                  transition={{ type: "spring", delay: 0.3 }} 
                  className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 border border-white/20 mb-8"
                >
                  <Calculator className="w-6 h-6 text-[#f44d0b]" />
                  <span className="text-lg font-bold">Simulateur Intelligent</span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-5xl sm:text-6xl lg:text-7xl font-black mb-8 leading-tight"
                >
                  Obtenez votre <motion.span
                    className="text-transparent bg-gradient-to-r from-[#f44d0b] to-[#e3440a] bg-clip-text"
                    animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
                    transition={{ duration: 10, repeat: Infinity }}
                    style={{ backgroundSize: "200%" }}
                  >Devis</motion.span>
                </motion.h1>

                <motion.p 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  transition={{ delay: 0.9 }} 
                  className="text-xl lg:text-2xl text-white/90 leading-relaxed mb-10"
                >
                  Calculez instantanément le prix de votre livraison en fonction de la destination et du poids
                </motion.p>

                <motion.div 
                  initial={{ opacity: 0, y: 30 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  transition={{ delay: 1.1 }}
                  className="flex flex-col sm:flex-row gap-5"
                >
                  <motion.button
                    onClick={() => openMapSelector('from')}
                    className="group bg-gradient-to-r from-[#f44d0b] to-[#e3440a] text-white px-8 py-5 rounded-2xl font-bold text-lg shadow-2xl flex items-center justify-center whitespace-nowrap"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span>Commencer un devis</span>
                    <motion.div animate={{ x: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.6 }} className="ml-3">
                      <ArrowRight className="w-5 h-5" />
                    </motion.div>
                  </motion.button>
                </motion.div>
              </motion.div>

              {/* Image 032-5.jpg à droite */}
              <motion.div
                initial={{ opacity: 0, x: 100, rotate: 5 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="lg:w-1/2 flex justify-center"
              >
                <div className="relative max-w-lg">
                  {/* Cadre décoratif avec effet 3D */}
                  
                  
                  {/* Image principale */}
                  <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 shadow-2xl transform hover:scale-[1.02] transition-transform duration-300">
                    <img 
                      src="/032-5.png" 
                      alt="Service de livraison Tawssil" 
                      className="w-full h-auto rounded-xl shadow-lg"
                    />
                    
                    {/* Badge sur l'image */}
                    <div className="absolute -top-3 -right-3 bg-gradient-to-r from-[#f44d0b] to-[#e3440a] text-white px-4 py-2 rounded-full shadow-lg">
                      <div className="flex items-center space-x-2">
                        <Truck className="w-4 h-4" />
                        <span className="text-sm font-bold">Service Premium</span>
                      </div>
                    </div>
                    
                    {/* Élément décoratif en bas à gauche */}
                    <div className="absolute -bottom-3 -left-3 bg-gradient-to-r from-[#246475] to-[#1a4a5a] text-white px-3 py-2 rounded-full shadow-lg">
                      <div className="flex items-center space-x-1">
                        <Star className="w-3 h-3" />
                        <span className="text-xs font-bold">100% Satisfait</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Décoration flottante */}
                  <motion.div 
                    animate={{ y: [-10, 10, -10] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute -top-6 -right-6 w-12 h-12 bg-[#f44d0b] rounded-full flex items-center justify-center shadow-lg"
                  >
                    <Shield className="w-6 h-6 text-white" />
                  </motion.div>
                </div>
              </motion.div>
            </div>

            {/* Statistiques en bas */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 }}
              className="grid grid-cols-3 gap-8 pt-16"
            >
              {stats.map((stat, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ scale: 1.1 }} 
                  className="text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, delay: i * 0.2 }}
                    className="text-4xl font-black text-white mb-2"
                  >
                    {stat.number}
                  </motion.div>
                  <div className="text-white/80 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* STATISTIQUES */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between items-center gap-4 lg:gap-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1 }}
                  className="flex-1 text-center group"
                >
                  <div 
                    className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center shadow-xl" 
                    style={{ backgroundColor: stat.color }}
                  >
                    <stat.icon className="w-9 h-9 text-white" />
                  </div>
                  <div className="text-4xl font-black text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURES RAPIDES */}
        <section className="py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-4 bg-white rounded-3xl shadow-xl flex items-center justify-center">
                    <f.icon className="w-9 h-9 text-[#246475]" />
                  </div>
                  <h3 className="font-bold text-xl">{f.title}</h3>
                  <p className="text-gray-600 text-sm mt-2">{f.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SIMULATEUR INTELLIGENT */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              whileInView={{ opacity: 1 }}
              className="text-center mb-16"
            >
              <h2 className="text-5xl font-black mb-4">
                Simulateur <span className="text-transparent bg-gradient-to-r from-[#246475] to-[#f44d0b] bg-clip-text">Intelligent</span>
              </h2>
              <p className="text-xl text-gray-600">Obtenez un devis personnalisé en 3 étapes simples</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Formulaire de calcul */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="bg-gradient-to-br from-white to-slate-50 rounded-3xl p-8 shadow-2xl border border-slate-200"
              >
                <div className="flex items-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#246475] to-[#1a4a5a] rounded-2xl flex items-center justify-center mr-4">
                    <Calculator className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900">Simulateur en Direct</h3>
                    <p className="text-slate-600">Remplissez les informations ci-dessous</p>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Adresse de départ */}
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="bg-white rounded-2xl p-6 border-2 border-slate-200 shadow-lg"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <MapPin className="w-6 h-6 text-[#f44d0b]" />
                        <label className="font-bold text-slate-700 text-lg">Adresse de départ</label>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => openMapSelector('from')}
                        className="flex items-center space-x-2 text-sm text-[#246475] hover:text-[#f44d0b] transition-colors font-medium"
                      >
                        <Map className="w-5 h-5" />
                        <span>Sélectionner sur la carte</span>
                      </motion.button>
                    </div>
                    <input
                      type="text"
                      value={calculatorState.fromAddress}
                      onChange={(e) => setCalculatorState(prev => ({ ...prev, fromAddress: e.target.value }))}
                      placeholder="Cliquez sur 'Sélectionner sur la carte' pour choisir une adresse"
                      className="w-full p-4 bg-slate-50 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#246475] focus:border-transparent text-lg"
                    />
                  </motion.div>

                  {/* Adresse d'arrivée */}
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="bg-white rounded-2xl p-6 border-2 border-slate-200 shadow-lg"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <MapPin className="w-6 h-6 text-[#f44d0b]" />
                        <label className="font-bold text-slate-700 text-lg">Adresse de destination</label>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => openMapSelector('to')}
                        className="flex items-center space-x-2 text-sm text-[#246475] hover:text-[#f44d0b] transition-colors font-medium"
                      >
                        <Map className="w-5 h-5" />
                        <span>Sélectionner sur la carte</span>
                      </motion.button>
                    </div>
                    <input
                      type="text"
                      value={calculatorState.toAddress}
                      onChange={(e) => setCalculatorState(prev => ({ ...prev, toAddress: e.target.value }))}
                      placeholder="Cliquez sur 'Sélectionner sur la carte' pour choisir une adresse"
                      className="w-full p-4 bg-slate-50 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#246475] focus:border-transparent text-lg"
                    />
                  </motion.div>

                  {/* Poids du colis */}
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="bg-white rounded-2xl p-6 border-2 border-slate-200 shadow-lg"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <Scale className="w-6 h-6 text-[#f44d0b]" />
                        <label className="font-bold text-slate-700 text-lg">Poids du colis (kg)</label>
                      </div>
                      <div className="text-sm text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                        0-10kg : tarif standard
                      </div>
                    </div>
                    <input
                      type="number"
                      value={calculatorState.weight}
                      onChange={(e) => setCalculatorState(prev => ({ ...prev, weight: e.target.value }))}
                      placeholder="Ex: 5.5"
                      step="0.1"
                      min="0.1"
                      className="w-full p-4 bg-slate-50 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#246475] focus:border-transparent text-lg"
                    />
                  </motion.div>

                  {/* Bouton de calcul */}
                  <motion.button
                    onClick={calculatePrice}
                    disabled={calculatorState.isCalculating}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-gradient-to-r from-[#f44d0b] to-[#e3440a] text-white py-5 rounded-2xl font-bold hover:shadow-2xl transition-all duration-300 flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed text-xl shadow-xl"
                  >
                    {calculatorState.isCalculating ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
                        />
                        <span>Calcul en cours...</span>
                      </>
                    ) : (
                      <>
                        <Calculator className="w-6 h-6" />
                        <span>Calculer le tarif</span>
                      </>
                    )}
                  </motion.button>

                  {/* Bouton de réinitialisation */}
                  {calculatorState.price !== '0 DA' && (
                    <motion.button
                      onClick={resetCalculator}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="w-full border-2 border-slate-300 text-slate-700 py-4 rounded-2xl font-semibold hover:border-[#246475] hover:text-[#246475] transition-all duration-300"
                    >
                      Nouveau calcul
                    </motion.button>
                  )}
                </div>
              </motion.div>

              {/* Résultats et tarifs */}
              <div className="space-y-8">
                {/* Résultat du calcul */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  className="bg-gradient-to-br from-[#246475] to-[#1a4a5a] rounded-3xl p-8 text-white shadow-2xl"
                >
                  <div className="flex items-center mb-6">
                    <DollarSign className="w-10 h-10 text-[#f44d0b] mr-4" />
                    <h3 className="text-2xl font-bold">Tarif Estimé</h3>
                  </div>
                  
                  <div className="text-center py-8">
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring" }}
                      className="text-6xl lg:text-7xl font-black mb-4"
                    >
                      {calculatorState.price}
                    </motion.div>
                    <p className="text-white/80 text-xl mb-6">
                      {calculatorState.showQuote ? 'Devis personnalisé' : 'Tarif standard'}
                    </p>

                    {calculatorState.quoteDetails && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-6 p-5 bg-white/10 rounded-xl backdrop-blur-sm"
                      >
                        <p className="text-lg text-white/90">{calculatorState.quoteDetails}</p>
                      </motion.div>
                    )}

                    {calculatorState.showQuote && (
                      <motion.button
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        whileHover={{ scale: 1.05 }}
                        className="w-full mt-8 bg-white text-[#f44d0b] py-4 rounded-2xl font-bold hover:shadow-lg transition-all duration-300 shadow-lg"
                      >
                        Confirmer ce devis
                      </motion.button>
                    )}
                  </div>
                </motion.div>

                {/* Tableau des tarifs standard */}
                {calculatorState.showTarifs && (
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="bg-white rounded-3xl p-8 shadow-2xl border border-slate-200"
                  >
                    <h3 className="text-2xl font-bold text-slate-900 mb-6">Tarifs Standards (0-10kg)</h3>
                    
                    <div className="space-y-4">
                      {standardPrices.map((range, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ x: 10 }}
                          className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-2xl transition-all duration-300 group"
                        >
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-[#246475] to-[#1a4a5a] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                              <Package className="w-6 h-6 text-white" />
                            </div>
                            <span className="font-bold text-slate-900 text-lg">
                              {range.min}-{range.max} kg
                            </span>
                          </div>
                          <span className="font-black text-[#f44d0b] text-2xl">{range.price}</span>
                        </motion.div>
                      ))}
                    </div>

                    <motion.div 
                      whileHover={{ scale: 1.02 }}
                      className="mt-8 p-5 bg-gradient-to-r from-[#f44d0b]/10 to-[#e3440a]/10 rounded-2xl border border-[#f44d0b]/20"
                    >
                      <p className="text-slate-700 text-lg">
                        <span className="font-bold text-[#f44d0b]">Note :</span> 
                        {" "}Pour les colis de plus de 10kg, un supplément de 50 DA par kg supplémentaire est appliqué automatiquement.
                      </p>
                    </motion.div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="py-20 bg-gradient-to-br from-[#246475] to-[#1a4a5a]">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="max-w-4xl mx-auto px-4 text-center text-white"
          >
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-16 border border-white/20">
              <h2 className="text-5xl font-black mb-6">Prêt à passer à la vitesse supérieure ?</h2>
              <p className="text-xl mb-10">Rejoignez les leaders qui nous font confiance</p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <motion.button 
                  whileHover={{ scale: 1.1 }} 
                  className="bg-[#f44d0b] text-white px-10 py-5 rounded-2xl font-bold shadow-2xl flex items-center space-x-3 mx-auto"
                >
                  <span>Demander un devis</span>
                  <ArrowRight className="w-6 h-6" />
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.05 }} 
                  className="border-2 border-white/50 text-white px-10 py-5 rounded-2xl font-bold hover:bg-white/10"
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