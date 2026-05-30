import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { OrderService } from '../../../../core/services/ecommerce/order.service';

@Component({
  selector: 'app-orders-index',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mx-auto px-4 py-12">
      <h1 class="text-3xl font-bold mb-8">Mes Commandes</h1>

      <div *ngIf="loading" class="animate-pulse space-y-4">
        <div *ngFor="let i of [1,2,3]" class="h-32 bg-gray-200 rounded-lg"></div>
      </div>

      <div *ngIf="!loading && orders.length === 0" class="text-center py-12">
        <p class="text-gray-500 mb-6">Vous n'avez pas encore passé de commande.</p>
        <a routerLink="/shop" class="text-emerald-600 hover:underline">Découvrir nos produits</a>
      </div>

      <div *ngIf="!loading && orders.length > 0" class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="border-b bg-gray-50">
              <th class="p-4 font-bold">N° Commande</th>
              <th class="p-4 font-bold">Date</th>
              <th class="p-4 font-bold">Statut</th>
              <th class="p-4 font-bold text-right">Total</th>
              <th class="p-4 font-bold">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let order of orders" class="border-b hover:bg-gray-50 transition">
              <td class="p-4 font-medium">{{ order.numero }}</td>
              <td class="p-4 text-gray-600">{{ order.created_at | date:'dd/MM/yyyy' }}</td>
              <td class="p-4">
                <span [class]="getStatusClass(order.status)" class="px-2 py-1 rounded-full text-xs font-bold uppercase">
                  {{ order.status_label }}
                </span>
              </td>
              <td class="p-4 text-right font-bold">{{ order.total | currency:'USD':'symbol':'1.0-0' }}</td>
              <td class="p-4">
                <a [routerLink]="['/shop/orders', order.id]" class="text-emerald-600 hover:underline">Détails</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class OrdersIndexComponent implements OnInit {
  orders: any[] = [];
  loading = true;

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.loading = true;
    this.orderService.getOrders().subscribe({
      next: (res) => {
        this.orders = res.data || res;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'completed': return 'bg-emerald-100 text-emerald-700';
      case 'pending': return 'bg-amber-100 text-amber-700';
      case 'processing': return 'bg-blue-100 text-blue-700';
      case 'cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  }
}
