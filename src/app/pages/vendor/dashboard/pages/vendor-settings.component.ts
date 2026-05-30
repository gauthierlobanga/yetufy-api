import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../../services/api.service';

interface VendorSettingsForm {
  raison_sociale: string;
  description: string;
  email: string;
  telephone: string;
}

@Component({
  selector: 'app-vendor-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="space-y-6">
      <div>
        <h1 class="text-2xl font-bold text-slate-900 dark:text-white">Paramètres boutique</h1>
        <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">Identité, contact et présentation de votre boutique.</p>
      </div>
      @if (loading) {
        <div class="h-72 animate-pulse rounded-lg bg-white dark:bg-slate-900"></div>
      } @else if (errorMessage) {
        <div class="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">{{ errorMessage }}</div>
      } @else {
        <form (ngSubmit)="save()" class="rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          @if (successMessage) {
            <div class="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{{ successMessage }}</div>
          }
          <div class="grid gap-5 md:grid-cols-2">
            <label class="space-y-2">
              <span class="text-sm font-medium text-slate-700 dark:text-slate-300">Nom de la boutique</span>
              <input [(ngModel)]="form.raison_sociale" name="raison_sociale" class="h-11 w-full rounded-lg border border-slate-200 px-3 dark:border-slate-700 dark:bg-slate-950 dark:text-white">
            </label>
            <label class="space-y-2">
              <span class="text-sm font-medium text-slate-700 dark:text-slate-300">Email</span>
              <input [(ngModel)]="form.email" name="email" type="email" class="h-11 w-full rounded-lg border border-slate-200 px-3 dark:border-slate-700 dark:bg-slate-950 dark:text-white">
            </label>
            <label class="space-y-2">
              <span class="text-sm font-medium text-slate-700 dark:text-slate-300">Téléphone</span>
              <input [(ngModel)]="form.telephone" name="telephone" class="h-11 w-full rounded-lg border border-slate-200 px-3 dark:border-slate-700 dark:bg-slate-950 dark:text-white">
            </label>
            <label class="space-y-2 md:col-span-2">
              <span class="text-sm font-medium text-slate-700 dark:text-slate-300">Description</span>
              <textarea [(ngModel)]="form.description" name="description" rows="5" class="w-full rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-950 dark:text-white"></textarea>
            </label>
          </div>
          <div class="mt-6 flex justify-end">
            <button type="submit" [disabled]="saving" class="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60">
              {{ saving ? 'Enregistrement...' : 'Enregistrer' }}
            </button>
          </div>
        </form>
      }
    </section>
  `,
})
export class VendorSettingsComponent implements OnInit {
  loading = true;
  saving = false;
  errorMessage = '';
  successMessage = '';
  form: VendorSettingsForm = {
    raison_sociale: '',
    description: '',
    email: '',
    telephone: '',
  };

  constructor(private readonly api: ApiService) {}

  ngOnInit(): void {
    this.api.getVendorSettings().subscribe({
      next: (response) => {
        this.loading = false;
        const tenant = response?.tenant ?? {};
        this.form = {
          raison_sociale: tenant.raison_sociale ?? '',
          description: tenant.description ?? '',
          email: tenant.email ?? '',
          telephone: tenant.telephone ?? '',
        };
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error?.error?.message ?? 'Impossible de charger les paramètres.';
      },
    });
  }

  save(): void {
    this.saving = true;
    this.successMessage = '';
    this.api.updateVendorSettings(this.form).subscribe({
      next: (response) => {
        this.saving = false;
        this.successMessage = response?.success ?? 'Paramètres enregistrés.';
      },
      error: (error) => {
        this.saving = false;
        this.errorMessage = error?.error?.message ?? 'Impossible d’enregistrer les paramètres.';
      },
    });
  }
}
