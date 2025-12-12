import api from './api';

// Types pour les données de livraison
export interface User {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  photo?: string;
  latitude?: number;
  longitude?: number;
}

export interface Colis {
  id: string;
  colis_type?: string;
  colis_label?: string;
  colis_photo?: string;
  colis_photo_url?: string;
  colis_description?: string;
  poids?: number;
  hauteur?: number;
  largeur?: number;
}

export interface Destinataire {
  id: string;
  user: User;
  adresse?: string;
  ville?: string;
}

export interface DemandeLivraison {
  id: string;
  client_id?: string;
  destinataire_id?: string;
  colis_id?: string;
  prix?: number;
  addresse_depot?: string;
  addresse_delivery?: string;
  info_additionnel?: string;
  lat_depot?: number;
  lng_depot?: number;
  lat_delivery?: number;
  lng_delivery?: number;
  client?: {
    id: string;
    user: User;
  };
  destinataire?: Destinataire;
  colis?: Colis;
}

export interface Commentaire {
  id: string;
  contenu: string;
  created_at: string;
  user?: User;
}

export interface Livraison {
  id: string;
  client_id: string;
  demande_livraisons_id: string;
  livreur_distributeur_id?: string;
  livreur_ramasseur_id?: string;
  bordereau_id?: string;
  code_pin?: string;
  date_ramassage?: string;
  date_livraison?: string;
  status: 'en_attente' | 'prise_en_charge_ramassage' | 'ramasse' | 'en_transit' | 'prise_en_charge_livraison' | 'livre' | 'annule';
  livreur_distributeur?: User;
  livreur_ramasseur?: User;
  demande_livraison: DemandeLivraison;
  destinataire?: User;
  client?: User;
  commentaires?: Commentaire[];
  bordereau?: any;
}

export interface LivraisonStats {
  livraisons_terminees: number;
  livraisons_en_attente: number;
  livraisons_en_cours: number;
  total_livraisons: number;
}

// Service de suivi des livraisons
class TrackingService {
  /**
   * Récupérer toutes les livraisons
   */
  async getAllLivraisons(): Promise<Livraison[]> {
    const response = await api.get('/livraisons');
    return response.data;
  }

  /**
   * Récupérer une livraison par son ID
   */
  async getLivraisonById(id: string): Promise<Livraison> {
    const response = await api.get(`/livraisons/${id}`);
    return response.data;
  }

  /**
   * Rechercher une livraison par code de suivi (code_label du colis)
   */
  async searchByTrackingCode(trackingCode: string): Promise<Livraison> {
    const response = await api.get(`/livraisons/track/${trackingCode}`);
    return response.data;
  }

  /**
   * Récupérer les livraisons d'un client
   */
  async getLivraisonsByClient(clientId: string): Promise<Livraison[]> {
    const response = await api.get(`/livraisons/getByClient/${clientId}`);
    return response.data;
  }

  /**
   * Récupérer les livraisons d'un livreur
   */
  async getLivraisonsByLivreur(livreurId: string): Promise<Livraison[]> {
    const response = await api.get(`/livraisons/getByLivreur/${livreurId}`);
    return response.data;
  }

  /**
   * Récupérer toutes les livraisons en cours
   */
  async getLivraisonsEnCours(): Promise<Livraison[]> {
    const response = await api.get('/livraisons/en-cours');
    return response.data;
  }

  /**
   * Récupérer les livraisons en cours d'un client
   */
  async getLivraisonsClientEnCours(clientId: string): Promise<Livraison[]> {
    const response = await api.get(`/livraisons/client/${clientId}/en-cours`);
    return response.data;
  }

  /**
   * Récupérer les livraisons en cours d'un livreur
   */
  async getLivraisonsLivreurEnCours(livreurId: string): Promise<Livraison[]> {
    const response = await api.get(`/livraisons/livreur/${livreurId}/en-cours`);
    return response.data;
  }

  /**
   * Récupérer les statistiques des livraisons d'un client
   */
  async getStatistiquesClient(clientId: string): Promise<LivraisonStats> {
    const response = await api.get(`/livraisons/${clientId}/statistiques`);
    return response.data;
  }

  /**
   * Récupérer les statistiques des livraisons d'un livreur
   */
  async getStatistiquesLivreur(livreurId: string): Promise<LivraisonStats> {
    const response = await api.get(`/livraisons/${livreurId}/statistiques/livreur`);
    return response.data;
  }

  /**
   * Mettre à jour le statut d'une livraison
   */
  async updateStatus(
    id: string,
    status: Livraison['status']
  ): Promise<Livraison> {
    const response = await api.patch(`/livraisons/${id}/status`, { status });
    return response.data;
  }

  /**
   * Assigner un livreur à une livraison
   */
  async assignLivreur(
    id: string,
    livreurId: string,
    type: 1 | 2 // 1 pour ramasseur, 2 pour distributeur
  ): Promise<Livraison> {
    const response = await api.patch(`/livraisons/${id}/assign-livreur`, {
      livreur_id: livreurId,
      type,
    });
    return response.data;
  }
}

export default new TrackingService();
