import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../../services/api.service';

@Component({
  selector: 'app-vendor-statistics',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="space-y-6">
      <div>
        <h1 class="text-2xl font-bold text-slate-900 dark:text-white">Statistiques</h1>
        <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">Vue synthétique des performances de votre boutique.</p>
      </div>
      @if (loading) {
        <div class="grid gap-4 md:grid-cols-4">
          @for (item of [1,2,3,4]; track item) {
            <div class="h-28 animate-pulse rounded-lg bg-white dark:bg-slate-900"></div>
          }
        </div>
      } @else if (errorMessage) {
        <div class="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">{{ errorMessage }}</div>
      } @else {
        <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          @for (item of cards; track item.label) {
            <article class="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <p class="text-sm text-slate-500">{{ item.label }}</p>
              <p class="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{{ item.value }}</p>
            </article>
          }
        </div>
        <div class="grid gap-6 xl:grid-cols-2">
          <div class="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 class="font-semibold text-slate-900 dark:text-white">Meilleurs produits</h2>
            <div class="mt-4 space-y-3">
              @for (product of topProducts; track product.id) {
                <div class="flex justify-between gap-4 text-sm">
                  <span class="truncate text-slate-700 dark:text-slate-300">{{ product.title || product.nom }}</span>
                  <span class="font-medium">{{ product.quantity || product.views_count || 0 }}</span>
                </div>
              } @empty {
                <p class="text-sm text-slate-500">Aucune donnée produit.</p>
              }
            </div>
          </div>
          <div class="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 class="font-semibold text-slate-900 dark:text-white">Statuts commandes</h2>
            <div class="mt-4 space-y-3">
              @for (status of orderStatuses; track status.status) {
                <div class="flex justify-between gap-4 text-sm">
                  <span class="text-slate-700 dark:text-slate-300">{{ status.status_label || status.status }}</span>
                  <span class="font-medium">{{ status.count }}</span>
                </div>
              } @empty {
                <p class="text-sm text-slate-500">Aucune commande.</p>
              }
            </div>
          </div>
        </div>
      }
    </section>
  `,
})
export class VendorStatisticsComponent implements OnInit {
  loading = true;
  errorMessage = '';
  cards: Array<{ label: string; value: string | number }> = [];
  topProducts: any[] = [];
  orderStatuses: any[] = [];

  constructor(private readonly api: ApiService) {}

  ngOnInit(): void {
    this.api.getVendorStatistics().subscribe({
      next: (response) => {
        this.loading = false;
        const summary = response?.summary ?? {};
        this.topProducts = response?.topProducts ?? [];
        this.orderStatuses = response?.orderStatuses ?? [];
        this.cards = [
          { label: 'Revenus', value: this.money(summary.total_revenue) },
          { label: 'Commandes', value: summary.total_orders ?? 0 },
          { label: 'Produits', value: summary.total_products ?? 0 },
          { label: 'Clients', value: summary.total_customers ?? 0 },
        ];
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error?.error?.message ?? 'Impossible de charger les statistiques.';
      },
    });
  }

  money(value: number | string | null | undefined): string {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(Number(value ?? 0));
  }
}
