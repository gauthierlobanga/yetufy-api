import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CategoryService } from '../../../../core/services/ecommerce/category.service';

@Component({
  selector: 'app-category-index',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mx-auto px-4 py-12">
      <h1 class="text-3xl font-bold mb-8 text-slate-900 dark:text-white">Catégories</h1>
      
      <div *ngIf="loading" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <div *ngFor="let i of [1,2,3,4,5,6,7,8]" class="animate-pulse bg-gray-200 h-40 rounded-2xl"></div>
      </div>

      <div *ngIf="!loading" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <a *ngFor="let cat of categories" 
           [routerLink]="['/shop/categories', cat.slug]"
           class="group relative overflow-hidden rounded-2xl aspect-square bg-slate-100 flex items-center justify-center p-6 text-center hover:shadow-xl transition-all border border-slate-200">
          <div class="z-10">
            <h3 class="font-bold text-lg group-hover:text-emerald-600 transition-colors">{{ cat.name }}</h3>
            <p class="text-sm text-slate-500">{{ cat.products_count || 0 }} produits</p>
          </div>
          <!-- Decorative Background -->
          <div class="absolute inset-0 bg-emerald-50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </a>
      </div>
    </div>
  `
})
export class CategoryIndexComponent implements OnInit {
  categories: any[] = [];
  loading = true;

  constructor(private categoryService: CategoryService) {}

  ngOnInit(): void {
    this.categoryService.getCategories().subscribe({
      next: (res) => {
        this.categories = res;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }
}
