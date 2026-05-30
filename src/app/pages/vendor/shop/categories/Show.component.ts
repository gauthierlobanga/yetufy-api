import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CategoryService } from '../../../../core/services/ecommerce/category.service';

@Component({
  selector: 'app-category-show',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mx-auto px-4 py-8">
      <div *ngIf="category" class="mb-8">
        <nav class="text-sm text-slate-500 mb-4">
          <a routerLink="/shop" class="hover:text-emerald-600">Boutique</a> /
          <span class="text-slate-900 font-medium">{{ category.name }}</span>
        </nav>
        <h1 class="text-3xl font-bold text-slate-900">{{ category.name }}</h1>
        <p class="text-slate-500 mt-2">{{ products.length }} produits trouvés</p>
      </div>

      <div *ngIf="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div *ngFor="let i of [1,2,3,4,5,6,7,8]" class="animate-pulse bg-gray-200 h-64 rounded-xl"></div>
      </div>

      <div *ngIf="!loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div *ngFor="let product of products" class="border rounded-xl overflow-hidden hover:shadow-lg transition bg-white">
          <img [src]="product.image_url || 'assets/placeholder.png'" [alt]="product.name" class="w-full h-48 object-cover">
          <div class="p-4">
            <h3 class="font-bold text-lg mb-2 truncate">{{ product.name }}</h3>
            <div class="flex justify-between items-center">
              <span class="text-emerald-600 font-bold">{{ product.price | currency:'USD':'symbol':'1.0-0' }}</span>
              <a [routerLink]="['/shop/products', product.slug]" class="text-xs bg-slate-100 px-3 py-1 rounded-full hover:bg-slate-200">
                Voir
              </a>
            </div>
          </div>
        </div>
      </div>

      <div *ngIf="!loading && products.length === 0" class="text-center py-24 bg-slate-50 rounded-3xl">
        <p class="text-slate-500">Aucun produit dans cette catégorie pour le moment.</p>
        <a routerLink="/shop" class="text-emerald-600 font-bold hover:underline mt-4 inline-block">Retour à la boutique</a>
      </div>
    </div>
  `
})
export class CategoryShowComponent implements OnInit {
  category: any = null;
  products: any[] = [];
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const slug = params['slug'];
      if (slug) {
        this.loadCategoryData(slug);
      }
    });
  }

  loadCategoryData(slug: string): void {
    this.loading = true;
    this.categoryService.getCategory(slug).subscribe(cat => {
      this.category = cat;
      this.categoryService.getCategoryProducts(slug).subscribe({
        next: (products) => {
          this.products = products.data || products;
          this.loading = false;
        },
        error: () => this.loading = false
      });
    });
  }
}
