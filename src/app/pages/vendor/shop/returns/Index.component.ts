import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReturnService } from '../../../../core/services/ecommerce/return.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-returns-index',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mx-auto px-4 py-12">
      <h1 class="text-3xl font-bold mb-8">Mes Retours & Remboursements</h1>

      <div *ngIf="loading" class="space-y-4">
        <div *ngFor="let i of [1,2]" class="animate-pulse bg-gray-200 h-32 rounded-lg"></div>
      </div>

      <div *ngIf="!loading && returns.length === 0" class="text-center py-12 bg-gray-50 rounded-3xl">
        <p class="text-gray-500 mb-4">Aucune demande de retour en cours.</p>
        <p class="text-sm text-gray-400">Pour retourner un article, rendez-vous dans l'historique de vos commandes.</p>
      </div>

      <div class="space-y-6">
        <div *ngFor="let ret of returns" class="border rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div class="flex items-center gap-3 mb-2">
              <span class="font-bold text-lg">Retour #{{ ret.id }}</span>
              <span [class]="getStatusClass(ret.status)" class="text-xs font-bold px-2 py-1 rounded-full uppercase">
                {{ ret.status_label }}
              </span>
            </div>
            <p class="text-gray-600 text-sm">Commande #{{ ret.order_numero }} · Demandé le {{ ret.created_at | date:'dd/MM/yyyy' }}</p>
          </div>
          <div class="text-right">
            <p class="font-bold text-emerald-600 mb-2">{{ ret.refund_amount | currency:'USD':'symbol':'1.0-0' }}</p>
            <a [routerLink]="['/shop/returns', ret.id]" class="text-sm text-gray-500 hover:text-emerald-600">Voir le suivi</a>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ReturnsComponent implements OnInit {
  returns: any[] = [];
  loading = true;

  constructor(private returnService: ReturnService) {}

  ngOnInit(): void {
    this.returnService.getReturns().subscribe({
      next: (res) => {
        this.returns = res;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'approved': return 'bg-emerald-100 text-emerald-700';
      case 'pending': return 'bg-amber-100 text-amber-700';
      case 'rejected': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  }
}
