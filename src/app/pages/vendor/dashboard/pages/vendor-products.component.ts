import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { VendorService } from '../../../../core/services/ecommerce/vendor.service';

@Component({
  selector: 'app-vendor-products',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="space-y-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 class="text-2xl font-bold text-slate-900 dark:text-white">Produits & catégories</h1>
          <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">Gérez le catalogue de votre boutique.</p>
        </div>
        <a [href]="tenant?.admin_url ? tenant.admin_url + '/products/produits/create' : '#'" target="_blank" class="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700">Nouveau produit</a>
      </div>

      @if (loading) {
        <div class="h-48 animate-pulse rounded-lg bg-white dark:bg-slate-900"></div>
      } @else if (errorMessage) {
        <div class="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">{{ errorMessage }}</div>
      } @else {
        <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          @for (product of products; track product.id) {
            <article class="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <img [src]="product.image" [alt]="product.nom" class="h-40 w-full object-cover">
              <div class="p-4">
                <div class="flex items-start justify-between gap-3">
                  <div class="min-w-0">
                    <h2 class="truncate font-semibold text-slate-900 dark:text-white">{{ product.nom }}</h2>
                    <p class="mt-1 text-xs text-slate-500">Stock: {{ product.stock || 0 }} · {{ product.statut || 'brouillon' }}</p>
                  </div>
                  <p class="font-semibold text-emerald-600">{{ money(product.prix) }}</p>
                </div>
                <a [href]="product.edit_url" target="_blank" class="mt-4 inline-flex text-sm font-medium text-emerald-600 hover:text-emerald-700">Modifier</a>
              </div>
            </article>
          } @empty {
            <div class="rounded-lg border border-slate-200 bg-white p-8 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">Aucun produit trouvé.</div>
          }
        </div>

        <div class="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 class="text-lg font-semibold text-slate-900 dark:text-white">Catégories</h2>
          <div class="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            @for (category of categories; track category.id) {
              <a [href]="category.url" target="_blank" class="rounded-lg border border-slate-200 p-4 text-sm hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800">
                <p class="font-medium text-slate-900 dark:text-white">{{ category.nom }}</p>
                <p class="mt-1 text-xs text-slate-500">{{ category.products_count || 0 }} produit(s)</p>
              </a>
            }
          </div>
        </div>
      }
    </section>
  `,
})
export class VendorProductsComponent implements OnInit {
  loading = true;
  errorMessage = '';
  tenant: any = null;
  products: any[] = [];
  categories: any[] = [];

  constructor(private readonly vendorService: VendorService) {}

  ngOnInit(): void {
    this.vendorService.getProducts().subscribe({
      next: (response) => {
        this.loading = false;
        this.tenant = response?.tenant;
        this.products = response?.recentProducts ?? [];
        this.categories = response?.categories ?? [];
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error?.error?.message ?? 'Impossible de charger les produits.';
      },
    });
  }

  money(value: number | string | null | undefined): string {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(Number(value ?? 0));
  }
}
