import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddressService } from '../../../../core/services/ecommerce/address.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-addresses-index',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container mx-auto px-4 py-12">
      <div class="flex justify-between items-center mb-8">
        <h1 class="text-3xl font-bold">Mes Adresses</h1>
        <button (click)="showForm = true" class="bg-emerald-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-emerald-700 transition">
          Ajouter une adresse
        </button>
      </div>

      <div *ngIf="loading" class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div *ngFor="let i of [1,2]" class="animate-pulse bg-gray-200 h-40 rounded-lg"></div>
      </div>

      <div *ngIf="!loading && addresses.length === 0 && !showForm" class="text-center py-12">
        <p class="text-gray-500">Aucune adresse enregistrée.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div *ngFor="let addr of addresses" class="p-6 border rounded-xl relative hover:border-emerald-500 transition">
          <div *ngIf="addr.is_default" class="absolute top-4 right-4 bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-1 rounded">
            Par défaut
          </div>
          <h3 class="font-bold text-lg mb-2">{{ addr.name }}</h3>
          <p class="text-gray-600 mb-1">{{ addr.address }}</p>
          <p class="text-gray-600 mb-4">{{ addr.city }}, {{ addr.zip }}</p>
          
          <div class="flex gap-4">
            <button (click)="deleteAddress(addr.id)" class="text-red-500 text-sm hover:underline">Supprimer</button>
            <button *ngIf="!addr.is_default" (click)="setDefault(addr.id)" class="text-emerald-600 text-sm hover:underline">Définir par défaut</button>
          </div>
        </div>
      </div>

      <!-- Add/Edit Form Modal (Simplifié) -->
      <div *ngIf="showForm" class="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <div class="bg-white rounded-2xl p-8 max-w-md w-full">
          <h2 class="text-2xl font-bold mb-6">Nouvelle Adresse</h2>
          <div class="space-y-4">
            <input [(ngModel)]="newAddress.name" placeholder="Nom complet" class="w-full p-3 border rounded-lg">
            <input [(ngModel)]="newAddress.address" placeholder="Adresse" class="w-full p-3 border rounded-lg">
            <div class="grid grid-cols-2 gap-4">
              <input [(ngModel)]="newAddress.city" placeholder="Ville" class="w-full p-3 border rounded-lg">
              <input [(ngModel)]="newAddress.zip" placeholder="Code Postal" class="w-full p-3 border rounded-lg">
            </div>
            <div class="flex gap-4 pt-4">
              <button (click)="showForm = false" class="flex-1 py-3 border rounded-lg">Annuler</button>
              <button (click)="saveAddress()" class="flex-1 py-3 bg-emerald-600 text-white rounded-lg font-bold">Enregistrer</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class AddressesComponent implements OnInit {
  addresses: any[] = [];
  loading = true;
  showForm = false;
  newAddress = { name: '', address: '', city: '', zip: '' };

  constructor(private addressService: AddressService) {}

  ngOnInit(): void {
    this.loadAddresses();
  }

  loadAddresses(): void {
    this.loading = true;
    this.addressService.getAddresses().subscribe({
      next: (res) => {
        this.addresses = res;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  saveAddress(): void {
    this.addressService.createAddress(this.newAddress).subscribe(() => {
      this.showForm = false;
      this.loadAddresses();
      this.newAddress = { name: '', address: '', city: '', zip: '' };
    });
  }

  deleteAddress(id: any): void {
    if (confirm('Supprimer cette adresse ?')) {
      this.addressService.deleteAddress(id).subscribe(() => this.loadAddresses());
    }
  }

  setDefault(id: any): void {
    this.addressService.setDefaultAddress(id).subscribe(() => this.loadAddresses());
  }
}
