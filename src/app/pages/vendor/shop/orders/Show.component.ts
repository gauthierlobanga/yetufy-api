import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { OrderService } from '../../../../core/services/ecommerce/order.service';

@Component({
  selector: 'app-order-show',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mx-auto px-4 py-12">
      <div *ngIf="loading" class="animate-pulse space-y-8">
        <div class="h-8 bg-gray-200 w-1/4 rounded"></div>
        <div class="h-64 bg-gray-200 rounded-3xl"></div>
      </div>

      <div *ngIf="!loading && order" class="space-y-8">
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <nav class="text-sm text-slate-500 mb-2">
              <a routerLink="/shop/orders" class="hover:text-emerald-600">Mes Commandes</a> /
              <span class="text-slate-900">#{{ order.numero }}</span>
            </nav>
            <h1 class="text-3xl font-bold">Commande #{{ order.numero }}</h1>
            <p class="text-slate-500">Passée le {{ order.created_at | date:'dd MMMM yyyy' }}</p>
          </div>
          <span [class]="getStatusClass(order.status)" class="px-4 py-2 rounded-full font-bold text-sm uppercase">
            {{ order.status_label }}
          </span>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Order Items -->
          <div class="lg:col-span-2 space-y-6">
            <div class="bg-white border rounded-3xl overflow-hidden">
              <div class="p-6 border-b bg-slate-50">
                <h3 class="font-bold text-lg">Articles commandés</h3>
              </div>
              <div class="divide-y">
                <div *ngFor="let item of order.items" class="p-6 flex items-center gap-6">
                  <img [src]="item.product.image_url || 'assets/placeholder.png'" class="w-20 h-20 object-cover rounded-xl">
                  <div class="flex-1">
                    <h4 class="font-bold text-slate-900">{{ item.product.name }}</h4>
                    <p class="text-sm text-slate-500">Prix unitaire: {{ item.price | currency:'USD':'symbol':'1.0-0' }}</p>
                    <p class="text-sm text-slate-500">Quantité: {{ item.quantity }}</p>
                  </div>
                  <div class="text-right font-bold text-slate-900">
                    {{ (item.price * item.quantity) | currency:'USD':'symbol':'1.0-0' }}
                  </div>
                </div>
              </div>
            </div>

            <!-- Shipping Info -->
            <div class="bg-white border rounded-3xl p-8">
              <h3 class="font-bold text-lg mb-6">Informations de livraison</h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <p class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Destinataire</p>
                  <p class="font-semibold">{{ order.shipping_name }}</p>
                  <p class="text-slate-600">{{ order.shipping_address }}</p>
                  <p class="text-slate-600">{{ order.shipping_city }}, {{ order.shipping_zip }}</p>
                </div>
                <div>
                  <p class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Contact</p>
                  <p class="text-slate-600">{{ order.shipping_email }}</p>
                  <p class="text-slate-600">{{ order.shipping_phone }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Totals -->
          <div class="space-y-6">
            <div class="bg-slate-900 text-white rounded-3xl p-8 shadow-xl">
              <h3 class="text-xl font-bold mb-6">Résumé</h3>
              <div class="space-y-4">
                <div class="flex justify-between text-slate-400">
                  <span>Sous-total</span>
                  <span>{{ order.subtotal | currency:'USD':'symbol':'1.0-0' }}</span>
                </div>
                <div class="flex justify-between text-slate-400">
                  <span>Livraison</span>
                  <span>{{ order.shipping_cost | currency:'USD':'symbol':'1.0-0' }}</span>
                </div>
                <div *ngIf="order.discount" class="flex justify-between text-emerald-400">
                  <span>Remise</span>
                  <span>-{{ order.discount | currency:'USD':'symbol':'1.0-0' }}</span>
                </div>
                <div class="border-t border-white/10 pt-4 flex justify-between text-xl font-black">
                  <span>Total</span>
                  <span class="text-emerald-400">{{ order.total | currency:'USD':'symbol':'1.0-0' }}</span>
                </div>
              </div>
            </div>

            <div class="bg-white border rounded-3xl p-6">
              <h4 class="font-bold mb-4">Besoin d'aide ?</h4>
              <p class="text-sm text-slate-500 mb-6">Si vous avez un problème avec votre commande, n'hésitez pas à nous contacter.</p>
              <button class="w-full py-3 border border-slate-200 rounded-xl text-sm font-bold hover:bg-slate-50 transition">
                Contacter le support
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class OrderShowComponent implements OnInit {
  order: any = null;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        this.loadOrder(id);
      }
    });
  }

  loadOrder(id: any): void {
    this.loading = true;
    this.orderService.getOrder(id).subscribe({
      next: (res) => {
        this.order = res;
        this.loading = false;
      },
      error: () => this.loading = false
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
