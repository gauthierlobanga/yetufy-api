import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../../services/api.service';

@Component({
  selector: 'app-vendor-payments',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="space-y-6">
      <div>
        <h1 class="text-2xl font-bold text-slate-900 dark:text-white">Paiements</h1>
        <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">Transactions et encaissements de la boutique.</p>
      </div>
      @if (loading) {
        <div class="h-40 animate-pulse rounded-lg bg-white dark:bg-slate-900"></div>
      } @else if (errorMessage) {
        <div class="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">{{ errorMessage }}</div>
      } @else {
        <div class="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <table class="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-800">
            <thead class="bg-slate-50 text-left text-xs uppercase text-slate-500 dark:bg-slate-800/70">
              <tr><th class="px-4 py-3">Référence</th><th class="px-4 py-3">Mode</th><th class="px-4 py-3">Statut</th><th class="px-4 py-3 text-right">Montant</th></tr>
            </thead>
            <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
              @for (payment of payments; track payment.id) {
                <tr>
                  <td class="px-4 py-3 font-medium text-slate-900 dark:text-white">{{ payment.reference || payment.transaction_id || payment.id }}</td>
                  <td class="px-4 py-3 text-slate-600 dark:text-slate-300">{{ payment.mode || '-' }}</td>
                  <td class="px-4 py-3"><span class="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300">{{ payment.statut }}</span></td>
                  <td class="px-4 py-3 text-right font-semibold">{{ money(payment.montant) }}</td>
                </tr>
              } @empty {
                <tr><td colspan="4" class="px-4 py-8 text-center text-slate-500">Aucun paiement.</td></tr>
              }
            </tbody>
          </table>
        </div>
      }
    </section>
  `,
})
export class VendorPaymentsComponent implements OnInit {
  loading = true;
  errorMessage = '';
  payments: any[] = [];

  constructor(private readonly api: ApiService) {}

  ngOnInit(): void {
    this.api.getVendorPayments().subscribe({
      next: (response) => {
        this.loading = false;
        this.payments = response?.paiements?.data ?? [];
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error?.error?.message ?? 'Impossible de charger les paiements.';
      },
    });
  }

  money(value: number | string | null | undefined): string {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(Number(value ?? 0));
  }
}
