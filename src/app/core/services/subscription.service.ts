// src/app/core/services/subscription.service.ts
import { Injectable } from '@angular/core';
import { Observable, of, throwError, timer } from 'rxjs';
import { delay, switchMap } from 'rxjs/operators';

export interface Subscription {
  id: string;
  plan: string;
  status: 'active' | 'expired' | 'canceled' | 'trial';
  is_expired: boolean;
  expires_at?: string;
  trial_ends_at?: string;
}

@Injectable({ providedIn: 'root' })
export class SubscriptionService {
  // Simulation : abonnement actif par défaut
  private mockSubscription: Subscription = {
    id: 'sub_123',
    plan: 'Growth',
    status: 'active',
    is_expired: false,
    expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 jours
  };

  /**
   * Récupère l'abonnement courant de l'utilisateur.
   * Remplace le contenu par un appel HTTP réel (ex: HttpClient.get<Subscription>('/api/subscription'))
   */
  getCurrentSubscription(): Observable<Subscription | null> {
    // Simule un délai réseau
    return of(this.mockSubscription).pipe(delay(500));
  }

  /**
   * Vérifie si l'abonnement est expiré et retourne un booléen.
   */
  isSubscriptionExpired(): Observable<boolean> {
    return this.getCurrentSubscription().pipe(
      switchMap(sub => {
        if (!sub) return of(false);
        return of(sub.is_expired);
      })
    );
  }

  /**
   * Force l'expiration (utile pour les tests)
   */
  expireSubscription(): void {
    this.mockSubscription.is_expired = true;
    this.mockSubscription.status = 'expired';
  }

  /**
   * Réactive l'abonnement (pour les tests)
   */
  reactivateSubscription(): void {
    this.mockSubscription.is_expired = false;
    this.mockSubscription.status = 'active';
    this.mockSubscription.expires_at = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
  }

  /**
   * Change de plan (simulation)
   */
  changePlan(plan: string): Observable<Subscription> {
    this.mockSubscription.plan = plan;
    return of(this.mockSubscription).pipe(delay(300));
  }
}
