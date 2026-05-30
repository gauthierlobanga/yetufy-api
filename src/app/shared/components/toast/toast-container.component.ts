// src/app/shared/components/toast-container/toast-container.component.ts
import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { NgFor } from '@angular/common';
import { Subscription } from 'rxjs';
import { ToastService, Toast } from '../../../core/services/toast.service';
import { getToastClasses, ToastType } from '../../utils/toast-utils';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { HlmIcon } from '@spartan-ng/helm/icon';
import {
  lucideShoppingCart,
  lucideMoon,
  lucideSun,
  lucideChevronRight,
} from '@ng-icons/lucide';

@Component({
  selector: '',
  standalone: true,
  imports: [NgIcon,HlmIcon],
  templateUrl: './toast-container.component.html',
  styles: [`
    @keyframes slideIn {
      from { opacity: 0; transform: translateX(100%); }
      to { opacity: 1; transform: translateX(0); }
    }
    .animate-slideIn {
      animation: slideIn 0.3s ease-out;
    }
  `],
  providers: [
    provideIcons({
      lucideShoppingCart,
      lucideMoon,
      lucideSun
    })
  ],
})
export class ToastContainerComponent implements OnInit, OnDestroy {
  private toastService = inject(ToastService);
  toasts: Toast[] = [];
  private sub?: Subscription;

  ngOnInit(): void {
    this.sub = this.toastService.toasts$.subscribe(t => this.toasts = t);
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  getClasses(type: string): string {
    return getToastClasses(type as ToastType);
  }

  removeToast(id: number): void {
    this.toastService.remove(id);
  }
}
