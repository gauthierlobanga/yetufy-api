import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoyaltyService } from '../../../../core/services/ecommerce/loyalty.service';

@Component({
  selector: 'app-loyalty-index',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mx-auto px-4 py-12">
      <div class="bg-emerald-600 rounded-3xl p-8 text-white mb-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <h1 class="text-3xl font-bold mb-2">Programme de Fidélité</h1>
          <p class="opacity-90">Cumulez des points à chaque achat et profitez de récompenses exclusives.</p>
        </div>
        <div class="bg-white/20 backdrop-blur-md p-6 rounded-2xl text-center min-w-[200px]">
          <p class="text-sm uppercase tracking-wider mb-1">Mes Points</p>
          <p class="text-5xl font-black">{{ points }}</p>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <!-- Rewards -->
        <div class="lg:col-span-2 space-y-8">
          <h2 class="text-2xl font-bold">Récompenses disponibles</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div *ngFor="let reward of rewards" class="border rounded-2xl p-6 hover:shadow-lg transition">
              <div class="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center text-2xl mb-4">
                🎁
              </div>
              <h3 class="font-bold text-lg mb-2">{{ reward.name }}</h3>
              <p class="text-gray-600 text-sm mb-6">{{ reward.description }}</p>
              <div class="flex justify-between items-center">
                <span class="font-bold text-emerald-600">{{ reward.points_cost }} pts</span>
                <button 
                  [disabled]="points < reward.points_cost"
                  (click)="redeem(reward.id)"
                  class="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-bold disabled:bg-gray-200 disabled:text-gray-400">
                  Échanger
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- History -->
        <div class="space-y-8">
          <h2 class="text-2xl font-bold">Historique</h2>
          <div class="space-y-4">
            <div *ngFor="let log of history" class="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
              <div>
                <p class="font-bold text-sm">{{ log.reason }}</p>
                <p class="text-xs text-gray-500">{{ log.created_at | date:'dd/MM/yyyy' }}</p>
              </div>
              <span [class]="log.points > 0 ? 'text-emerald-600' : 'text-red-600'" class="font-bold">
                {{ log.points > 0 ? '+' : '' }}{{ log.points }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class LoyaltyComponent implements OnInit {
  points = 0;
  rewards: any[] = [];
  history: any[] = [];

  constructor(private loyaltyService: LoyaltyService) {}

  ngOnInit(): void {
    this.loyaltyService.getLoyaltyPoints().subscribe(res => this.points = res.points);
    this.loyaltyService.getRewards().subscribe(res => this.rewards = res);
    this.loyaltyService.getLoyaltyHistory().subscribe(res => this.history = res);
  }

  redeem(id: any): void {
    if (confirm('Échanger vos points contre cette récompense ?')) {
      this.loyaltyService.redeemReward(id).subscribe(() => {
        // Refresh
        this.ngOnInit();
      });
    }
  }
}
