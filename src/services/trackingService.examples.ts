/**
 * Exemples d'utilisation du service de suivi
 */

import trackingService, { Livraison } from '../services/trackingService';

// ==========================================
// Exemple 1: Rechercher un colis par code
// ==========================================
export async function searchPackage(trackingCode: string) {
  try {
    const livraison = await trackingService.searchByTrackingCode(trackingCode);
    
    if (livraison) {
      console.log('Colis trouvé:', livraison);
      console.log('Statut:', livraison.status);
      console.log('Client:', livraison.client?.nom);
    } else {
      console.log('Aucun colis trouvé avec ce code');
    }
  } catch (error) {
    console.error('Erreur lors de la recherche:', error);
  }
}

// ==========================================
// Exemple 2: Récupérer toutes les livraisons en cours
// ==========================================
export async function getActivDeliveries() {
  try {
    const livraisons = await trackingService.getLivraisonsEnCours();
    console.log(`${livraisons.length} livraisons en cours`);
    return livraisons;
  } catch (error) {
    console.error('Erreur:', error);
  }
}

// ==========================================
// Exemple 3: Statistiques d'un client
// ==========================================
export async function getClientStats(clientId: string) {
  try {
    const stats = await trackingService.getStatistiquesClient(clientId);
    console.log('Statistiques client:', {
      total: stats.total_livraisons,
      terminées: stats.livraisons_terminees,
      enCours: stats.livraisons_en_cours,
      enAttente: stats.livraisons_en_attente
    });
    return stats;
  } catch (error) {
    console.error('Erreur:', error);
  }
}

// ==========================================
// Exemple 4: Mettre à jour le statut
// ==========================================
export async function updatePackageStatus(
  livraisonId: string,
  newStatus: Livraison['status']
) {
  try {
    const updatedLivraison = await trackingService.updateStatus(
      livraisonId,
      newStatus
    );
    console.log('Statut mis à jour:', updatedLivraison.status);
    return updatedLivraison;
  } catch (error) {
    console.error('Erreur lors de la mise à jour:', error);
  }
}

// ==========================================
// Exemple 5: Assigner un livreur
// ==========================================
export async function assignDeliveryPerson(
  livraisonId: string,
  livreurId: string,
  type: 'ramasseur' | 'distributeur'
) {
  try {
    const typeCode = type === 'ramasseur' ? 1 : 2;
    const result = await trackingService.assignLivreur(
      livraisonId,
      livreurId,
      typeCode
    );
    console.log('Livreur assigné avec succès');
    return result;
  } catch (error) {
    console.error('Erreur lors de l\'assignation:', error);
  }
}

// ==========================================
// Exemple 6: Récupérer les livraisons d'un client
// ==========================================
export async function getClientDeliveries(clientId: string) {
  try {
    const livraisons = await trackingService.getLivraisonsByClient(clientId);
    console.log(`${livraisons.length} livraisons pour ce client`);
    
    // Grouper par statut
    const byStatus = livraisons.reduce((acc, liv) => {
      acc[liv.status] = (acc[liv.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    console.log('Répartition par statut:', byStatus);
    return livraisons;
  } catch (error) {
    console.error('Erreur:', error);
  }
}

// ==========================================
// Exemple 7: Surveillance en temps réel
// ==========================================
export function setupRealTimeTracking(
  trackingCode: string,
  onUpdate: (livraison: Livraison | null) => void,
  intervalSeconds: number = 30
) {
  // Récupérer immédiatement
  trackingService.searchByTrackingCode(trackingCode).then(onUpdate);
  
  // Puis toutes les X secondes
  const interval = setInterval(async () => {
    const livraison = await trackingService.searchByTrackingCode(trackingCode);
    onUpdate(livraison);
  }, intervalSeconds * 1000);
  
  // Retourner une fonction de nettoyage
  return () => clearInterval(interval);
}

// ==========================================
// Exemple 8: Utilisation dans un composant React
// ==========================================
/*
import { useState, useEffect } from 'react';
import trackingService from '../services/trackingService';

function MyComponent() {
  const [livraison, setLivraison] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await trackingService.searchByTrackingCode('CODE123');
        setLivraison(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div>Chargement...</div>;
  if (error) return <div>Erreur: {error}</div>;
  
  return (
    <div>
      <h1>Colis #{livraison?.id}</h1>
      <p>Statut: {livraison?.status}</p>
    </div>
  );
}
*/
