import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ProductService } from '../../../../core/services/ecommerce/product.service';
import { CartService } from '../../../../core/services/ecommerce/cart.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-show',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="container mx-auto px-4 py-12">
      <div *ngIf="loading" class="animate-pulse flex flex-col md:flex-row gap-12">
        <div class="w-full md:w-1/2 bg-gray-200 h-96 rounded-xl"></div>
        <div class="w-full md:w-1/2 space-y-4">
          <div class="h-8 bg-gray-200 w-3/4 rounded"></div>
          <div class="h-6 bg-gray-200 w-1/4 rounded"></div>
          <div class="h-24 bg-gray-200 w-full rounded"></div>
          <div class="h-12 bg-gray-200 w-1/2 rounded"></div>
        </div>
      </div>

      <div *ngIf="!loading && product" class="flex flex-col md:flex-row gap-12">
        <!-- Product Images -->
        <div class="w-full md:w-1/2">
          <img [src]="product.image_url || 'assets/placeholder.png'" [alt]="product.name" class="w-full rounded-xl shadow-lg">
          <div class="grid grid-cols-4 gap-4 mt-4" *ngIf="product.images?.length">
             <img *ngFor="let img of product.images" [src]="img.url" class="w-full h-24 object-cover rounded-lg cursor-pointer border hover:border-emerald-500">
          </div>
        </div>

        <!-- Product Details -->
        <div class="w-full md:w-1/2">
          <nav class="text-sm text-gray-500 mb-4">
            <a routerLink="/shop" class="hover:text-emerald-600">Boutique</a> /
            <a [routerLink]="['/shop/categories', product.category?.slug]" class="hover:text-emerald-600">{{ product.category?.name }}</a>
          </nav>

          <h1 class="text-3xl font-bold mb-2">{{ product.name }}</h1>
          <p class="text-2xl text-emerald-600 font-bold mb-6">{{ product.price | currency:'USD':'symbol':'1.0-0' }}</p>
          
          <div class="prose max-w-none mb-8">
            <p>{{ product.description }}</p>
          </div>

          <div class="flex items-center gap-4 mb-8">
            <div class="flex items-center border rounded-lg">
              <button (click)="quantity = quantity > 1 ? quantity - 1 : 1" class="px-4 py-2 hover:bg-gray-100">-</button>
              <input type="number" [(ngModel)]="quantity" class="w-12 text-center border-none focus:ring-0" readonly>
              <button (click)="quantity = quantity + 1" class="px-4 py-2 hover:bg-gray-100">+</button>
            </div>
            <button (click)="addToCart()" [disabled]="adding" class="flex-1 bg-emerald-600 text-white py-3 rounded-lg font-bold hover:bg-emerald-700 transition flex items-center justify-center gap-2">
              <span *ngIf="adding" class="animate-spin border-2 border-white border-t-transparent rounded-full w-5 h-5"></span>
              {{ adding ? 'Ajout en cours...' : 'Ajouter au panier' }}
            </button>
          </div>

          <div class="border-t pt-6 space-y-4">
            <div class="flex items-center gap-3 text-sm text-gray-600">
              <span class="font-semibold w-24">Disponibilité:</span>
              <span [class.text-emerald-600]="product.stock > 0" [class.text-red-600]="product.stock <= 0">
                {{ product.stock > 0 ? 'En stock (' + product.stock + ')' : 'Rupture de stock' }}
              </span>
            </div>
            <div class="flex items-center gap-3 text-sm text-gray-600">
              <span class="font-semibold w-24">Catégorie:</span>
              <span>{{ product.category?.name }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ProductShowComponent implements OnInit {
  product: any = null;
  loading = true;
  adding = false;
  quantity = 1;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const slug = params['slug'];
      if (slug) {
        this.loadProduct(slug);
      }
    });
  }

  loadProduct(slug: string): void {
    this.loading = true;
    this.productService.getProduct(slug).subscribe({
      next: (res) => {
        this.product = res;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  addToCart(): void {
    if (!this.product) return;
    this.adding = true;
    this.cartService.addToCart(this.product.id, this.quantity).subscribe({
      next: () => {
        this.adding = false;
        // Trigger notification or open mini-cart
      },
      error: () => {
        this.adding = false;
      }
    });
  }
}
