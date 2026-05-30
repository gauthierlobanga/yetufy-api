import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../../services/api.service';

@Component({
  selector: 'app-vendor-orders',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="space-y-6">
      <div>
        <h1 class="text-2xl font-bold text-slate-900 dark:text-white">Commandes</h1>
        <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">Suivi des commandes de la boutique.</p>
      </div>
      @if (loading) {
        <div class="h-40 animate-pulse rounded-lg bg-white dark:bg-slate-900"></div>
      } @else if (errorMessage) {
        <div class="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">{{ errorMessage }}</div>
      }
      @if (!loading && !errorMessage) {
        <div class="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <table class="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-800">
            <thead class="bg-slate-50 text-left text-xs uppercase text-slate-500 dark:bg-slate-800/70">
              <tr><th class="px-4 py-3">Commande</th><th class="px-4 py-3">Client</th><th class="px-4 py-3">Statut</th><th class="px-4 py-3 text-right">Total</th></tr>
            </thead>
            <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
              @for (order of orders; track order.id) {
                <tr>
                  <td class="px-4 py-3 font-medium text-slate-900 dark:text-white">{{ order.numero_commande || order.id }}</td>
                  <td class="px-4 py-3 text-slate-600 dark:text-slate-300">{{ order.client }}</td>
                  <td class="px-4 py-3"><span class="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300">{{ order.statut }}</span></td>
                  <td class="px-4 py-3 text-right font-semibold">{{ money(order.total) }}</td>
                </tr>
              } @empty {
                <tr><td colspan="4" class="px-4 py-8 text-center text-slate-500">Aucune commande.</td></tr>
              }
            </tbody>
          </table>
        </div>
      }
    </section>
  `,
})
export class VendorOrdersComponent implements OnInit {
  loading = true;
  errorMessage = '';
  orders: any[] = [];

  constructor(private readonly api: ApiService) {}

  ngOnInit(): void {
    this.api.getVendorOrders().subscribe({
      next: (response) => {
        this.loading = false;
        this.orders = response?.commandes?.data ?? [];
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error?.error?.message ?? 'Impossible de charger les commandes.';
      },
    });
  }

  money(value: number | string | null | undefined): string {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(Number(value ?? 0));
  }
}
