import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../../../core/services/ecommerce/product.service';
import { CategoryService } from '../../../../core/services/ecommerce/category.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products-index',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="container mx-auto px-4 py-8">
      <div class="flex flex-col md:flex-row gap-8">
        <!-- Sidebar Filters -->
        <aside class="w-full md:w-1/4">
          <h2 class="text-xl font-bold mb-4">Filtres</h2>
          
          <div class="mb-6">
            <h3 class="font-semibold mb-2">Catégories</h3>
            <ul class="space-y-2">
              <li *ngFor="let cat of categories">
                <a [routerLink]="['/shop/categories', cat.slug]" class="text-gray-600 hover:text-emerald-600">
                  {{ cat.name }}
                </a>
              </li>
            </ul>
          </div>

          <div class="mb-6">
            <h3 class="font-semibold mb-2">Prix</h3>
            <div class="flex items-center gap-2">
              <input type="number" [(ngModel)]="filters.min_price" placeholder="Min" class="w-full p-2 border rounded">
              <input type="number" [(ngModel)]="filters.max_price" placeholder="Max" class="w-full p-2 border rounded">
            </div>
          </div>

          <button (click)="applyFilters()" class="w-full bg-emerald-600 text-white py-2 rounded hover:bg-emerald-700 transition">
            Appliquer
          </button>
        </aside>

        <!-- Product Grid -->
        <main class="w-full md:w-3/4">
          <div class="flex justify-between items-center mb-6">
            <h1 class="text-2xl font-bold">Nos Produits</h1>
            <div class="flex items-center gap-4">
              <input type="text" [(ngModel)]="filters.search" (keyup.enter)="applyFilters()" placeholder="Rechercher..." class="p-2 border rounded">
              <select [(ngModel)]="filters.sort" (change)="applyFilters()" class="p-2 border rounded">
                <option value="newest">Nouveautés</option>
                <option value="price_asc">Prix croissant</option>
                <option value="price_desc">Prix décroissant</option>
              </select>
            </div>
          </div>

          <div *ngIf="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div *ngFor="let i of [1,2,3,4,5,6]" class="animate-pulse bg-gray-200 h-64 rounded-lg"></div>
          </div>

          <div *ngIf="!loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div *ngFor="let product of products" class="border rounded-lg overflow-hidden hover:shadow-lg transition">
              <img [src]="product.image_url || 'assets/placeholder.png'" [alt]="product.name" class="w-full h-48 object-cover">
              <div class="p-4">
                <h3 class="font-bold text-lg mb-2">{{ product.name }}</h3>
                <p class="text-gray-600 text-sm mb-4 line-clamp-2">{{ product.description }}</p>
                <div class="flex justify-between items-center">
                  <span class="text-emerald-600 font-bold">{{ product.price | currency:'USD':'symbol':'1.0-0' }}</span>
                  <a [routerLink]="['/shop/products', product.slug]" class="text-sm bg-gray-100 px-3 py-1 rounded hover:bg-gray-200">
                    Voir plus
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div *ngIf="!loading && products.length === 0" class="text-center py-12">
            <p class="text-gray-500">Aucun produit trouvé.</p>
          </div>
        </main>
      </div>
    </div>
  `
})
export class ProductsIndexComponent implements OnInit {
  products: any[] = [];
  categories: any[] = [];
  loading = true;
  filters: any = {
    search: '',
    category: '',
    min_price: null,
    max_price: null,
    sort: 'newest'
  };

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();
  }

  loadCategories(): void {
    this.categoryService.getCategories().subscribe(res => {
      this.categories = res;
    });
  }

  loadProducts(): void {
    this.loading = true;
    this.productService.getProducts(this.filters).subscribe({
      next: (res) => {
        this.products = res.data || res;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  applyFilters(): void {
    this.loadProducts();
  }
}
