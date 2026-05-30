import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VendorService } from '../../../core/services/ecommerce/vendor.service';

@Component({
  selector: 'app-merchant-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl:'./merchant-dashboard.component.html'
})
export class MerchantDashboardComponent implements OnInit {
[x: string]: any;
  loading = true;
  errorMessage = '';
  tenant: any = null;
  stats: any = {
    revenue: 0,
    orders_count: 0,
    products_count: 0,
    customers_count: 0,
    pending_orders: 0,
    low_stock_products: 0
  };
  trial: any = null;
  recentProducts: any[] = [];
  recentOrders: any[] = [];
  plans: Record<string, string[]> = {};

  constructor(private readonly vendorService: VendorService) {}

  ngOnInit(): void {
    this.vendorService.getDashboard().subscribe({
      next: (response) => {
        this.loading = false;
        this.tenant = response?.tenant;
        this.stats = { ...this.stats, ...(response?.stats ?? {}) };
        this.trial = response?.trial ?? null;
        this.recentProducts = response?.recentProducts ?? [];
        this.recentOrders = response?.recentOrders ?? [];
        this.plans = response?.allPlansFeatures ?? {};
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error?.error?.message ?? 'Impossible de charger le dashboard vendeur.';
      },
    });
  }

  money(value: number | string | null | undefined): string {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(Number(value ?? 0));
  }
}
