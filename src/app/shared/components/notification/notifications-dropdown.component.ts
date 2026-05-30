import { HlmPopoverImports } from './../../../../../libs/ui/popover/src/index';
import { HlmButtonImports } from './../../../../../libs/ui/button/src/index';
import { NotificationService } from './../../../services/notification.service';
import { Notification } from './../../types/notification.type';
// notifications-dropdown.component.ts
import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { NgFor, NgIf, NgClass } from '@angular/common';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-notifications-dropdown',
  standalone: true,
  imports: [
    NgFor, NgIf,
    HlmButtonImports,HlmPopoverImports],
  templateUrl: './notifications-dropdown.component.html',
  styles: [`
    @keyframes bellRing {
      0%, 100% { transform: rotate(0); }
      25% { transform: rotate(5deg); }
      75% { transform: rotate(-5deg); }
    }
    .animate-bell {
      animation: bellRing 0.5s ease-in-out infinite;
      animation-delay: 5s;
    }
  `]
})
export class NotificationsDropdownComponent implements OnInit, OnDestroy {
  private notificationService = inject(NotificationService);
  notifications: Notification[] = [];
  // notifications: Notification[] = [];
  unreadCount = 0;
  notifOpen = false;
  private sub: Subscription | undefined;

  ngOnInit() {
    this.sub = this.notificationService.notifications$.subscribe(notifs => {
      this.notifications = notifs;
      this.unreadCount = notifs.filter(n => !n.read_at).length;
    });
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }

  markAllAsRead() {
    this.notificationService.markAllAsRead();
  }

  markAsRead(id: string) {
    this.notificationService.markAsRead(id);
  }

  openNotification(notif: Notification) {
    if (notif['url']) {
      // router.navigate...
    }
  }
}
