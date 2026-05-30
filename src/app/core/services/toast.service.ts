// src/app/core/services/toast.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Toast {
  id: number;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  duration?: number;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private nextId = 0;
  private toastsSubject = new BehaviorSubject<Toast[]>([]);
  toasts$ = this.toastsSubject.asObservable();

  success(message: string, duration = 5000) { this.addToast('success', message, duration); }
  error(message: string, duration = 7000) { this.addToast('error', message, duration); }
  info(message: string, duration = 5000) { this.addToast('info', message, duration); }
  warning(message: string, duration = 5000) { this.addToast('warning', message, duration); }

  remove(id: number) {
    const current = this.toastsSubject.value.filter(t => t.id !== id);
    this.toastsSubject.next(current);
  }

  private addToast(type: Toast['type'], message: string, duration: number) {
    const id = this.nextId++;
    const toast: Toast = { id, type, message, duration };
    this.toastsSubject.next([...this.toastsSubject.value, toast]);
    if (duration > 0) {
      setTimeout(() => this.remove(id), duration);
    }
  }
}
