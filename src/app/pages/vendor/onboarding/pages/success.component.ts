import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { environment } from '../../../../../environments/environment';

@Component({
  selector: 'app-onboarding-success',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div class="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 text-center space-y-6">
        <div class="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-5xl">
          🎉
        </div>
        <h1 class="text-3xl font-extrabold text-slate-900">Boutique Prête !</h1>
        <p class="text-slate-600">Votre boutique a été configurée avec succès. Vous pouvez maintenant accéder à votre tableau de bord vendeur.</p>
        
        <div class="bg-slate-50 p-4 rounded-2xl border border-slate-100">
           <p class="text-sm text-slate-500 mb-1">Votre adresse boutique :</p>
           <a [href]="tenantUrl" target="_blank" class="text-emerald-600 font-bold hover:underline">{{ tenantUrl }}</a>
        </div>

        <div class="space-y-4 pt-4">
          <a [href]="adminUrl" class="block w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold hover:bg-emerald-700 transition">
            Accéder au Dashboard
          </a>
          <a routerLink="/" class="block text-slate-500 hover:underline">Retour à l'accueil</a>
        </div>
      </div>
    </div>
  `
})
export class OnboardingSuccessComponent implements OnInit {
  tenantSlug = '';
  tenantUrl = '';
  adminUrl = '';
  
  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const params = this.route.snapshot.queryParams;
    this.tenantSlug = params['tenant'] || 'ma-boutique';
    this.tenantUrl = params['url'] || this.buildTenantUrl(this.tenantSlug);
    this.adminUrl = params['admin_url'] || `${this.tenantUrl}/vendeur`;

    try {
      localStorage.setItem('tenant_slug', this.tenantSlug);
    } catch {
      // localStorage is not available during server-side rendering.
    }
  }

  private buildTenantUrl(slug: string): string {
    const api = new URL(environment.apiUrl);
    const host = ['localhost', '127.0.0.1'].includes(api.hostname)
      ? `${slug}.localhost${api.port ? `:${api.port}` : ''}`
      : `${slug}.${api.hostname}`;

    return `${api.protocol}//${host}`;
  }
}
