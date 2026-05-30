import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../../../../core/services/ecommerce/cart.service';

@Component({
  selector: 'app-cart-index',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mx-auto px-4 py-12">
      <h1 class="text-3xl font-bold mb-8">Votre Panier</h1>

      <div *ngIf="loading" class="animate-pulse space-y-4">
        <div *ngFor="let i of [1,2,3]" class="h-24 bg-gray-200 rounded-lg"></div>
      </div>

      <div *ngIf="!loading && (!cart || !cart.items?.length)" class="text-center py-12">
        <p class="text-gray-500 mb-6">Votre panier est vide.</p>
        <a routerLink="/shop" class="bg-emerald-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-emerald-700 transition">
          Continuer mes achats
        </a>
      </div>

      <div *ngIf="!loading && cart && cart.items?.length" class="flex flex-col lg:flex-row gap-12">
        <!-- Cart Items -->
        <div class="flex-1 space-y-6">
          <div *ngFor="let item of cart.items" class="flex items-center gap-6 p-4 border rounded-lg">
            <img [src]="item.product.image_url || 'assets/placeholder.png'" [alt]="item.product.name" class="w-24 h-24 object-cover rounded-md">
            <div class="flex-1">
              <h3 class="font-bold text-lg">{{ item.product.name }}</h3>
              <p class="text-gray-600 text-sm">{{ item.product.price | currency:'USD':'symbol':'1.0-0' }}</p>
            </div>
            <div class="flex items-center border rounded">
              <button (click)="updateQuantity(item.id, item.quantity - 1)" class="px-3 py-1 hover:bg-gray-100">-</button>
              <span class="px-3">{{ item.quantity }}</span>
              <button (click)="updateQuantity(item.id, item.quantity + 1)" class="px-3 py-1 hover:bg-gray-100">+</button>
            </div>
            <div class="text-right min-w-25">
              <p class="font-bold text-emerald-600">{{ (item.product.price * item.quantity) | currency:'USD':'symbol':'1.0-0' }}</p>
              <button (click)="removeItem(item.id)" class="text-red-500 text-sm hover:underline mt-2">Supprimer</button>
            </div>
          </div>
        </div>

        <!-- Summary -->
        <div class="w-full lg:w-1/3">
          <div class="bg-gray-50 p-6 rounded-xl border">
            <h2 class="text-xl font-bold mb-6">Résumé de la commande</h2>
            <div class="space-y-4 mb-6">
              <div class="flex justify-between">
                <span class="text-gray-600">Sous-total</span>
                <span>{{ cart.subtotal | currency:'USD':'symbol':'1.0-0' }}</span>
              </div>
              <div class="flex justify-between" *ngIf="cart.discount">
                <span class="text-gray-600">Remise</span>
                <span class="text-red-600">-{{ cart.discount | currency:'USD':'symbol':'1.0-0' }}</span>
              </div>
              <div class="flex justify-between font-bold text-lg border-t pt-4">
                <span>Total</span>
                <span class="text-emerald-600">{{ cart.total | currency:'USD':'symbol':'1.0-0' }}</span>
              </div>
            </div>
            <a routerLink="/shop/checkout" class="block w-full bg-emerald-600 text-white text-center py-3 rounded-lg font-bold hover:bg-emerald-700 transition">
              Passer la commande
            </a>
          </div>
        </div>
      </div>
    </div>
  `
})
export class CartIndexComponent implements OnInit {
  cart: any = null;
  loading = true;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartService.cart$.subscribe(cart => {
      this.cart = cart;
      this.loading = false;
    });
  }

  updateQuantity(itemId: any, quantity: number): void {
    if (quantity < 1) return;
    this.loading = true;
    this.cartService.updateQuantity(itemId, quantity).subscribe({
      next: () => this.loading = false,
      error: () => this.loading = false
    });
  }

  removeItem(itemId: any): void {
    this.loading = true;
    this.cartService.removeFromCart(itemId).subscribe({
      next: () => this.loading = false,
      error: () => this.loading = false
    });
  }
}
