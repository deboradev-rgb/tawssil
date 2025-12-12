import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Livraison } from '../services/trackingService';
import { MapPin, Navigation, Package, Truck, Loader } from 'lucide-react';

interface TrackingMapProps {
  livraison: Livraison;
}

interface RouteResponse {
  routes: Array<{
    geometry: {
      coordinates: [number, number][];
    };
    distance: number;
    duration: number;
  }>;
  waypoints: Array<{
    location: [number, number];
  }>;
}

// Fix pour les icônes Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function TrackingMap({ livraison }: TrackingMapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const polylineRef = useRef<L.Polyline | null>(null);
  const [isLoadingRoute, setIsLoadingRoute] = useState(false);
  const [routeError, setRouteError] = useState<string | null>(null);
  const [routeInfo, setRouteInfo] = useState<{ distance: string; duration: string } | null>(null);

  // Obtenir les coordonnées de départ (ramassage)
  const getStartPosition = () => {
    const demande = livraison.demande_livraison;
    if (demande?.lat_depot && demande?.lng_depot) {
      return {
        lat: demande.lat_depot,
        lng: demande.lng_depot,
        address: demande.addresse_depot || 'Point de départ'
      };
    }
    return null;
  };

  // Obtenir les coordonnées d'arrivée (livraison)
  const getEndPosition = () => {
    const demande = livraison.demande_livraison;
    if (demande?.lat_delivery && demande?.lng_delivery) {
      return {
        lat: demande.lat_delivery,
        lng: demande.lng_delivery,
        address: demande.addresse_delivery || 'Point de livraison'
      };
    }
    return null;
  };

  // Obtenir la position du livreur actif
  const getLivreurPosition = () => {
    let livreur;
    
    if (livraison.status === 'prise_en_charge_ramassage' || livraison.status === 'ramasse') {
      livreur = livraison.livreur_ramasseur;
    } else if (livraison.status === 'prise_en_charge_livraison' || livraison.status === 'en_transit') {
      livreur = livraison.livreur_distributeur;
    }
    
    if (livreur?.latitude && livreur?.longitude) {
      return {
        lat: livreur.latitude,
        lng: livreur.longitude,
        name: `${livreur.prenom} ${livreur.nom}`,
        phone: livreur.telephone
      };
    }
    
    return null;
  };

  const startPos = getStartPosition();
  const endPos = getEndPosition();
  const livreurPos = getLivreurPosition();

  // Fonction pour récupérer l'itinéraire depuis l'API OSRM
  const fetchRoute = async (start: [number, number], end: [number, number], via?: [number, number]) => {
    try {
      setIsLoadingRoute(true);
      setRouteError(null);

      // Construire l'URL OSRM
      let coordinates = `${start[1]},${start[0]};${end[1]},${end[0]}`;
      
      // Ajouter le point intermédiaire si disponible
      if (via) {
        coordinates = `${start[1]},${start[0]};${via[1]},${via[0]};${end[1]},${end[0]}`;
      }

      const url = `https://router.project-osrm.org/route/v1/driving/${coordinates}?overview=full&geometries=geojson&steps=true`;
      
      const response = await fetch(url);
      const data: RouteResponse = await response.json();

      if (data.routes && data.routes.length > 0) {
        const route = data.routes[0];
        
        // Convertir les coordonnées GeoJSON en format Leaflet [lat, lng]
        const coordinates = route.geometry.coordinates.map((coord): L.LatLngTuple => [coord[1], coord[0]]);
        
        // Mettre à jour les informations de route
        setRouteInfo({
          distance: (route.distance / 1000).toFixed(2),
          duration: Math.round(route.duration / 60).toString()
        });
        
        return coordinates;
      } else {
        throw new Error('Aucun itinéraire trouvé');
      }
    } catch (error) {
      console.error('Erreur lors de la récupération de l\'itinéraire:', error);
      setRouteError('Impossible de calculer l\'itinéraire. Utilisation de la ligne droite.');
      return null;
    } finally {
      setIsLoadingRoute(false);
    }
  };

  // Fonction pour dessiner l'itinéraire
  const drawRoute = (coordinates: L.LatLngTuple[]) => {
    if (!mapRef.current || coordinates.length < 2) return;

    // Supprimer l'ancienne polyligne
    if (polylineRef.current) {
      polylineRef.current.remove();
    }

    // Créer une nouvelle polyligne avec l'itinéraire
    polylineRef.current = L.polyline(coordinates, {
      color: '#3b82f6',
      weight: 6,
      opacity: 0.8,
      lineJoin: 'round',
      lineCap: 'round'
    }).addTo(mapRef.current);
  };

  // Fonction de fallback : ligne droite
  const drawStraightLine = () => {
    if (!mapRef.current || !startPos || !endPos) return;

    const points: L.LatLngTuple[] = [
      [startPos.lat, startPos.lng],
      [endPos.lat, endPos.lng]
    ];

    if (livreurPos) {
      points.splice(1, 0, [livreurPos.lat, livreurPos.lng]);
    }

    drawRoute(points);
  };

  // Fonction principale pour calculer et dessiner l'itinéraire
  const calculateAndDrawRoute = async () => {
    if (!startPos || !endPos) return;

    let viaPoint: [number, number] | undefined;
    if (livreurPos) {
      viaPoint = [livreurPos.lat, livreurPos.lng];
    }

    const routeCoordinates = await fetchRoute(
      [startPos.lat, startPos.lng],
      [endPos.lat, endPos.lng],
      viaPoint
    );

    if (routeCoordinates) {
      drawRoute(routeCoordinates);
      
      // Ajuster la vue pour afficher tout l'itinéraire
      if (mapRef.current) {
        const bounds = L.latLngBounds(routeCoordinates);
        mapRef.current.fitBounds(bounds, { padding: [50, 50] });
      }
    } else {
      // Fallback à la ligne droite
      drawStraightLine();
      
      // Ajuster la vue pour les marqueurs
      if (mapRef.current) {
        const bounds: L.LatLngTuple[] = [];
        if (startPos) bounds.push([startPos.lat, startPos.lng]);
        if (livreurPos) bounds.push([livreurPos.lat, livreurPos.lng]);
        if (endPos) bounds.push([endPos.lat, endPos.lng]);
        
        if (bounds.length > 0) {
          mapRef.current.fitBounds(bounds, { padding: [50, 50] });
        }
      }
    }
  };

  // Initialiser les marqueurs
  const addMarkers = () => {
    if (!mapRef.current) return;

    // Nettoyer les anciens marqueurs
    mapRef.current.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        mapRef.current?.removeLayer(layer);
      }
    });

    // Icône personnalisée pour le point de départ
    const startIcon = L.divIcon({
      className: 'custom-marker',
      html: `<div style="background-color: #22c55e; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3); font-weight: bold; color: white;">D</div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 16],
    });

    // Icône pour la position du livreur
    const livreurIcon = L.divIcon({
      className: 'custom-marker',
      html: `<div style="background-color: #f97316; width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 3px solid white; box-shadow: 0 2px 10px rgba(0,0,0,0.4); font-weight: bold; color: white; font-size: 18px;">🚚</div>`,
      iconSize: [36, 36],
      iconAnchor: [18, 18],
    });

    // Icône pour le point d'arrivée
    const endIcon = L.divIcon({
      className: 'custom-marker',
      html: `<div style="background-color: #ef4444; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3); font-weight: bold; color: white;">A</div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 16],
    });

    // Ajouter les marqueurs
    if (startPos) {
      L.marker([startPos.lat, startPos.lng], { icon: startIcon })
        .addTo(mapRef.current)
        .bindPopup(`<b>Point de départ</b><br>${startPos.address}`);
    }

    if (livreurPos) {
      L.marker([livreurPos.lat, livreurPos.lng], { icon: livreurIcon })
        .addTo(mapRef.current)
        .bindPopup(`<b>Livreur: ${livreurPos.name}</b><br>${livreurPos.phone || ''}`);
    }

    if (endPos) {
      L.marker([endPos.lat, endPos.lng], { icon: endIcon })
        .addTo(mapRef.current)
        .bindPopup(`<b>Destination</b><br>${endPos.address}`);
    }
  };

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialiser la carte
    if (!mapRef.current) {
      const defaultCenter: [number, number] = [33.5731104, -7.6207213];
      let center = defaultCenter;
      
      if (startPos) {
        center = [startPos.lat, startPos.lng];
      } else if (endPos) {
        center = [endPos.lat, endPos.lng];
      }

      mapRef.current = L.map(mapContainerRef.current).setView(center, 13);

      // Ajouter la couche de tuiles
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(mapRef.current);
    }

    // Nettoyer l'ancien itinéraire
    if (polylineRef.current) {
      polylineRef.current.remove();
      polylineRef.current = null;
    }

    // Ajouter les marqueurs
    addMarkers();

    // Calculer l'itinéraire
    if (startPos && endPos) {
      calculateAndDrawRoute();
    } else {
      // Ajuster la vue pour les marqueurs disponibles
      const bounds: L.LatLngTuple[] = [];
      if (startPos) bounds.push([startPos.lat, startPos.lng]);
      if (livreurPos) bounds.push([livreurPos.lat, livreurPos.lng]);
      if (endPos) bounds.push([endPos.lat, endPos.lng]);
      
      if (bounds.length > 0 && mapRef.current) {
        mapRef.current.fitBounds(bounds, { padding: [50, 50] });
      }
    }

    return () => {
      // Nettoyer la polyligne
      if (polylineRef.current && mapRef.current) {
        polylineRef.current.remove();
        polylineRef.current = null;
      }
    };
  }, [livraison]);

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-lg border border-gray-200">
      <div className="w-full relative bg-gray-100" style={{ height: '450px' }}>
        <div 
          ref={mapContainerRef} 
          className="w-full h-full"
          style={{ zIndex: 0 }}
        />
        
        {/* Badge du statut */}
        <div className="absolute top-4 right-4 bg-[#f44d0b] text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg flex items-center gap-1" style={{ zIndex: 1000 }}>
          <Truck className="w-3 h-3" />
          {livraison.status === 'en_transit' ? 'En transit' : 
           livraison.status === 'prise_en_charge_ramassage' ? 'Ramassage en cours' :
           livraison.status === 'ramasse' ? 'Colis ramassé' :
           livraison.status === 'prise_en_charge_livraison' ? 'En livraison' :
           livraison.status === 'livre' ? 'Livré' : 'En attente'}
        </div>
        
        {/* Informations d'itinéraire */}
        {routeInfo && (
          <div className="absolute top-4 left-4 bg-white px-3 py-2 rounded-lg shadow-lg flex gap-4 text-xs" style={{ zIndex: 1000 }}>
            <div>
              <span className="font-semibold text-gray-700">Distance:</span>
              <span className="ml-1 text-gray-900">{routeInfo.distance} km</span>
            </div>
            <div>
              <span className="font-semibold text-gray-700">Durée:</span>
              <span className="ml-1 text-gray-900">{routeInfo.duration} min</span>
            </div>
          </div>
        )}
        
        {/* Loading overlay */}
        {isLoadingRoute && (
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20" style={{ zIndex: 999 }}>
            <div className="bg-white p-4 rounded-lg shadow-lg flex items-center gap-3">
              <Loader className="w-5 h-5 animate-spin text-blue-600" />
              <span className="text-sm font-medium">Calcul de l'itinéraire en cours...</span>
            </div>
          </div>
        )}
        
        {/* Message d'erreur */}
        {routeError && (
          <div className="absolute top-16 left-4 bg-yellow-100 border border-yellow-400 text-yellow-700 px-3 py-2 rounded text-xs max-w-xs" style={{ zIndex: 999 }}>
            ⚠️ {routeError}
          </div>
        )}
        
        {/* Message si pas de données GPS */}
        {!startPos && !endPos && !livreurPos && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100" style={{ zIndex: 999 }}>
            <div className="text-center">
              <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-sm text-gray-600">Aucune donnée GPS disponible</p>
            </div>
          </div>
        )}
      </div>
      
      {/* Informations du trajet */}
      <div className="p-4 space-y-3 bg-gray-50">
        {startPos && (
          <div className="flex items-start gap-3">
            <div className="mt-1 bg-green-100 p-2 rounded-full">
              <MapPin className="w-4 h-4 text-green-600" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold text-gray-500 uppercase">Départ</p>
              <p className="text-sm text-gray-900">{startPos.address}</p>
            </div>
          </div>
        )}
        
        {livreurPos && (
          <div className="flex items-start gap-3">
            <div className="mt-1 bg-orange-100 p-2 rounded-full">
              <Navigation className="w-4 h-4 text-orange-600" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold text-gray-500 uppercase">Livreur</p>
              <p className="text-sm text-gray-900">{livreurPos.name}</p>
              {livreurPos.phone && (
                <p className="text-xs text-gray-600">{livreurPos.phone}</p>
              )}
            </div>
          </div>
        )}
        
        {endPos && (
          <div className="flex items-start gap-3">
            <div className="mt-1 bg-red-100 p-2 rounded-full">
              <Package className="w-4 h-4 text-red-600" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold text-gray-500 uppercase">Destination</p>
              <p className="text-sm text-gray-900">{endPos.address}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default TrackingMap;