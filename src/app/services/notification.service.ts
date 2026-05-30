// notification.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Notification } from '../shared/types/notification.type';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private notifs = new BehaviorSubject<Notification[]>([]);
  notifications$ = this.notifs.asObservable();

  // Méthodes pour mettre à jour (à connecter au backend)
  addNotification(notif: Notification) { }
  markAsRead(id: string) { }
  markAllAsRead() { }
}
