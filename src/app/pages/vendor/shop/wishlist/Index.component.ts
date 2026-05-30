import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WishlistService } from '../../../../core/services/ecommerce/wishlist.service';
import { CartService } from '../../../../core/services/ecommerce/cart.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-wishlist-index',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mx-auto px-4 py-12">
      <h1 class="text-3xl font-bold mb-8">Ma Liste de Souhaits</h1>

      <div *ngIf="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div *ngFor="let i of [1,2,3,4]" class="animate-pulse bg-gray-200 h-64 rounded-lg"></div>
      </div>

      <div *ngIf="!loading && wishlist.length === 0" class="text-center py-12">
        <p class="text-gray-500 mb-6">Votre liste de souhaits est vide.</p>
        <a routerLink="/shop" class="bg-emerald-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-emerald-700 transition">
          Découvrir les produits
        </a>
      </div>

      <div *ngIf="!loading && wishlist.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div *ngFor="let item of wishlist" class="border rounded-lg overflow-hidden group">
          <div class="relative">
            <img [src]="item.product.image_url || 'assets/placeholder.png'" [alt]="item.product.name" class="w-full h-48 object-cover">
            <button (click)="removeFromWishlist(item.product.id)" class="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md text-red-500 hover:bg-red-50">
              ✕
            </button>
          </div>
          <div class="p-4">
            <h3 class="font-bold mb-2 truncate">{{ item.product.name }}</h3>
            <p class="text-emerald-600 font-bold mb-4">{{ item.product.price | currency:'USD':'symbol':'1.0-0' }}</p>
            <button (click)="addToCart(item.product)" class="w-full border border-emerald-600 text-emerald-600 py-2 rounded hover:bg-emerald-600 hover:text-white transition">
              Ajouter au panier
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class WishlistComponent implements OnInit {
  wishlist: any[] = [];
  loading = true;

  constructor(
    private wishlistService: WishlistService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.wishlistService.wishlist$.subscribe(items => {
      this.wishlist = items;
      this.loading = false;
    });
  }

  removeFromWishlist(productId: any): void {
    this.wishlistService.toggleWishlist(productId).subscribe();
  }

  addToCart(product: any): void {
    this.cartService.addToCart(product.id, 1).subscribe();
  }
}
