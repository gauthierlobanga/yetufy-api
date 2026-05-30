import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators, FormArray } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import {
  OnboardingService,
  ConfigureData,
  DocumentType,
  DocumentEntry
} from '../../../../core/services/ecommerce/onboarding.service';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-onboarding-configure',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 py-8 px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl mx-auto">

        <!-- Header -->
        <div class="text-center mb-8">
          <h1 class="text-3xl font-extrabold text-slate-900">Configurer votre boutique</h1>
          <p class="mt-2 text-slate-500">Complétez les étapes ci-dessous pour lancer votre espace vendeur</p>
        </div>

        <!-- Progress Bar -->
        <div class="flex items-center justify-center gap-1 mb-10">
          <ng-container *ngFor="let s of stepLabels; let i = index">
            <div class="flex flex-col items-center gap-1 min-w-[48px]">
              <div
                class="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300 cursor-pointer"
                [class.bg-emerald-600]="step > i + 1"
                [class.border-emerald-600]="step >= i + 1"
                [class.text-white]="step >= i + 1"
                [class.bg-emerald-600]="step === i + 1"
                [class.border-slate-300]="step < i + 1"
                [class.text-slate-400]="step < i + 1"
                (click)="goToStep(i + 1)">
                <span *ngIf="step <= i + 1">{{ i + 1 }}</span>
                <span *ngIf="step > i + 1">✓</span>
              </div>
              <span class="text-[10px] font-medium text-slate-500 hidden sm:block">{{ s }}</span>
            </div>
            <div *ngIf="i < stepLabels.length - 1"
              class="h-0.5 w-6 sm:w-10 mt-[-16px] sm:mt-[-20px] transition-colors duration-300"
              [class.bg-emerald-500]="step > i + 1"
              [class.bg-slate-200]="step <= i + 1">
            </div>
          </ng-container>
        </div>

        <!-- Loading config data -->
        <div *ngIf="loadingConfig" class="flex flex-col items-center py-20">
          <div class="h-12 w-12 rounded-full border-4 border-slate-200 border-t-emerald-500 animate-spin"></div>
          <p class="mt-4 text-sm text-slate-500">Chargement de la configuration...</p>
        </div>

        <!-- Form -->
        <form *ngIf="!loadingConfig" [formGroup]="configForm" (ngSubmit)="onSubmit()"
          class="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden transition-all duration-300">

          <!-- ═══════════════ STEP 1: Identité ═══════════════ -->
          <div *ngIf="step === 1" class="p-8 space-y-6 animate-fadeIn">
            <div class="flex items-center gap-3 mb-2">
              <div class="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center text-xl">🏪</div>
              <h2 class="text-2xl font-bold text-slate-900">Identité de votre boutique</h2>
            </div>

            <div class="space-y-2">
              <label class="font-semibold text-slate-700 text-sm">Nom de la boutique <span class="text-red-500">*</span></label>
              <input formControlName="shop_name" placeholder="Ex: Ma Super Boutique"
                class="w-full p-4 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition bg-slate-50/50">
            </div>

            <div class="space-y-2">
              <label class="font-semibold text-slate-700 text-sm">Adresse web <span class="text-red-500">*</span></label>
              <div class="flex items-center p-4 border border-slate-200 rounded-2xl bg-slate-50/50 transition focus-within:ring-4 focus-within:ring-emerald-500/10 focus-within:border-emerald-500">
                <input formControlName="shop_slug" placeholder="ma-boutique"
                  class="flex-1 bg-transparent border-none focus:ring-0 focus:outline-none text-slate-800">
                <span class="text-slate-400 font-medium text-sm">.yetufy.com</span>
              </div>
              <p *ngIf="slugChecking" class="text-xs text-emerald-600 animate-pulse flex items-center gap-1">
                <span class="inline-block w-3 h-3 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></span>
                Vérification...
              </p>
              <p *ngIf="slugAvailable === true && !slugChecking" class="text-xs text-emerald-600 font-medium">✓ Disponible</p>
              <p *ngIf="slugAvailable === false && !slugChecking" class="text-xs text-red-500 font-medium">✕ Ce domaine est déjà pris</p>
            </div>

            <div class="space-y-2">
              <label class="font-semibold text-slate-700 text-sm">Description <span class="text-slate-400 text-xs">(optionnel)</span></label>
              <textarea formControlName="shop_description" rows="3" placeholder="Décrivez votre boutique en quelques mots..."
                class="w-full p-4 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition bg-slate-50/50 resize-none"></textarea>
            </div>

            <div class="flex justify-end pt-4">
              <button type="button" (click)="nextStep()"
                [disabled]="!configForm.get('shop_name')?.valid || slugAvailable !== true"
                class="bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-lg shadow-emerald-500/20">
                Suivant →
              </button>
            </div>
          </div>

          <!-- ═══════════════ STEP 2: Contact ═══════════════ -->
          <div *ngIf="step === 2" class="p-8 space-y-6 animate-fadeIn">
            <div class="flex items-center gap-3 mb-2">
              <div class="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-xl">📧</div>
              <h2 class="text-2xl font-bold text-slate-900">Contact & Sécurité</h2>
            </div>

            <div class="space-y-2">
              <label class="font-semibold text-slate-700 text-sm">Email de contact <span class="text-red-500">*</span></label>
              <input formControlName="contact_email" type="email" placeholder="contact@maboutique.com"
                class="w-full p-4 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition bg-slate-50/50">
            </div>

            <div class="space-y-2">
              <label class="font-semibold text-slate-700 text-sm">Téléphone <span class="text-slate-400 text-xs">(optionnel)</span></label>
              <div class="flex gap-2">
                <select formControlName="phone_code"
                  class="w-32 p-4 border border-slate-200 rounded-2xl bg-slate-50/50 focus:ring-4 focus:ring-emerald-500/10 transition">
                  <option *ngFor="let c of countries" [value]="c.phone_code">{{ c.phone_code }} {{ c.name }}</option>
                </select>
                <input formControlName="contact_phone" type="tel" placeholder="812345678"
                  class="flex-1 p-4 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition bg-slate-50/50">
              </div>
            </div>

            <div class="space-y-2">
              <label class="font-semibold text-slate-700 text-sm">Mot de passe <span class="text-red-500">*</span></label>
              <input formControlName="password" type="password" placeholder="Minimum 8 caractères"
                class="w-full p-4 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition bg-slate-50/50">
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-2">
                <label class="font-semibold text-slate-700 text-sm">Devise</label>
                <select formControlName="currency"
                  class="w-full p-4 border border-slate-200 rounded-2xl bg-slate-50/50 focus:ring-4 focus:ring-emerald-500/10 transition">
                  <option *ngFor="let cur of currencies" [value]="cur.code">{{ cur.code }} — {{ cur.name }}</option>
                </select>
              </div>
              <div class="space-y-2">
                <label class="font-semibold text-slate-700 text-sm">Langue</label>
                <select formControlName="language"
                  class="w-full p-4 border border-slate-200 rounded-2xl bg-slate-50/50 focus:ring-4 focus:ring-emerald-500/10 transition">
                  <option *ngFor="let lang of languages" [value]="lang.code">{{ lang.name }}</option>
                </select>
              </div>
            </div>

            <div class="flex justify-between pt-4">
              <button type="button" (click)="prevStep()" class="border border-slate-200 px-8 py-3 rounded-xl font-bold hover:bg-slate-50 transition text-slate-600">← Retour</button>
              <button type="button" (click)="nextStep()"
                [disabled]="!configForm.get('contact_email')?.valid || !configForm.get('password')?.valid"
                class="bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-lg shadow-emerald-500/20">
                Suivant →
              </button>
            </div>
          </div>

          <!-- ═══════════════ STEP 3: Logo ═══════════════ -->
          <div *ngIf="step === 3" class="p-8 space-y-6 animate-fadeIn">
            <div class="flex items-center gap-3 mb-2">
              <div class="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center text-xl">🎨</div>
              <h2 class="text-2xl font-bold text-slate-900">Logo de la boutique</h2>
            </div>
            <p class="text-sm text-slate-500">Choisissez une image qui représente votre marque. Formats : JPEG, PNG, WebP (max 2 Mo).</p>

            <div class="flex flex-col items-center gap-6 py-4">
              <!-- Logo preview -->
              <div class="relative group">
                <div *ngIf="!logoPreview"
                  class="w-36 h-36 rounded-3xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center gap-2 text-slate-400 cursor-pointer hover:border-emerald-400 hover:text-emerald-500 transition-all"
                  (click)="logoInput.click()">
                  <span class="text-4xl">📷</span>
                  <span class="text-xs font-medium">Cliquez pour ajouter</span>
                </div>
                <div *ngIf="logoPreview" class="relative">
                  <img [src]="logoPreview" alt="Logo preview"
                    class="w-36 h-36 rounded-3xl object-cover border-2 border-emerald-200 shadow-lg">
                  <button type="button" (click)="removeLogo()"
                    class="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center hover:bg-red-600 transition shadow-lg">
                    ✕
                  </button>
                </div>
                <input #logoInput type="file" accept="image/jpeg,image/png,image/webp" class="hidden"
                  (change)="onLogoSelected($event)">
              </div>
              <button *ngIf="!logoPreview" type="button" (click)="logoInput.click()"
                class="px-6 py-3 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition">
                Parcourir les fichiers
              </button>
            </div>

            <div class="flex justify-between pt-4">
              <button type="button" (click)="prevStep()" class="border border-slate-200 px-8 py-3 rounded-xl font-bold hover:bg-slate-50 transition text-slate-600">← Retour</button>
              <button type="button" (click)="nextStep()"
                class="bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-500/20">
                Suivant →
              </button>
            </div>
          </div>

          <!-- ═══════════════ STEP 4: Réseaux sociaux ═══════════════ -->
          <div *ngIf="step === 4" class="p-8 space-y-6 animate-fadeIn">
            <div class="flex items-center gap-3 mb-2">
              <div class="w-10 h-10 rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center text-xl">🔗</div>
              <h2 class="text-2xl font-bold text-slate-900">Réseaux sociaux</h2>
            </div>
            <p class="text-sm text-slate-500">Ajoutez vos liens de réseaux sociaux pour renforcer la confiance de vos clients. <span class="text-slate-400">(tous optionnels)</span></p>

            <div class="space-y-4">
              <div *ngFor="let social of socialFields" class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0" [style.background]="social.bgColor">
                  {{ social.icon }}
                </div>
                <input [formControlName]="social.field" [placeholder]="social.placeholder"
                  class="flex-1 p-4 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition bg-slate-50/50">
              </div>
            </div>

            <div class="flex justify-between pt-4">
              <button type="button" (click)="prevStep()" class="border border-slate-200 px-8 py-3 rounded-xl font-bold hover:bg-slate-50 transition text-slate-600">← Retour</button>
              <button type="button" (click)="nextStep()"
                class="bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-500/20">
                Suivant →
              </button>
            </div>
          </div>

          <!-- ═══════════════ STEP 5: Documents légaux ═══════════════ -->
          <div *ngIf="step === 5" class="p-8 space-y-6 animate-fadeIn">
            <div class="flex items-center gap-3 mb-2">
              <div class="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center text-xl">📄</div>
              <h2 class="text-2xl font-bold text-slate-900">Documents légaux</h2>
            </div>
            <p class="text-sm text-slate-500">Fournissez les informations de vos documents juridiques. Les champs marqués <span class="text-red-500 font-bold">*</span> sont obligatoires.</p>

            <!-- Required Documents -->
            <div *ngIf="requiredDocuments.length > 0" class="space-y-4">
              <h3 class="text-sm font-bold text-slate-600 uppercase tracking-wider">Documents obligatoires</h3>
              <div *ngFor="let doc of requiredDocuments; let i = index"
                class="p-5 border border-amber-200 bg-amber-50/40 rounded-2xl space-y-3">
                <div class="flex items-center gap-2">
                  <span class="text-amber-600 font-bold text-sm">{{ doc.nom }}</span>
                  <span class="text-[10px] bg-amber-200 text-amber-700 px-2 py-0.5 rounded-full font-bold uppercase">Obligatoire</span>
                </div>
                <p *ngIf="doc.description" class="text-xs text-slate-500">{{ doc.description }}</p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input [placeholder]="'N° du document'" class="p-3 border border-slate-200 rounded-xl text-sm bg-white focus:ring-2 focus:ring-emerald-500/20 transition"
                    (input)="updateDocument(doc.id, 'numero_document', $event)">
                  <input type="date" class="p-3 border border-slate-200 rounded-xl text-sm bg-white focus:ring-2 focus:ring-emerald-500/20 transition"
                    (input)="updateDocument(doc.id, 'date_delivrance', $event)">
                  <input type="date" class="p-3 border border-slate-200 rounded-xl text-sm bg-white focus:ring-2 focus:ring-emerald-500/20 transition"
                    [placeholder]="'Date expiration'"
                    (input)="updateDocument(doc.id, 'date_expiration', $event)">
                  <input [placeholder]="'Lieu de délivrance'" class="p-3 border border-slate-200 rounded-xl text-sm bg-white focus:ring-2 focus:ring-emerald-500/20 transition"
                    (input)="updateDocument(doc.id, 'lieu_delivrance', $event)">
                </div>
              </div>
            </div>

            <!-- Optional Documents -->
            <div *ngIf="optionalDocuments.length > 0" class="space-y-4">
              <h3 class="text-sm font-bold text-slate-600 uppercase tracking-wider mt-6">Documents optionnels</h3>
              <div *ngFor="let doc of optionalDocuments; let i = index"
                class="p-5 border border-slate-200 bg-slate-50/40 rounded-2xl space-y-3">
                <div class="flex items-center gap-2">
                  <span class="text-slate-700 font-bold text-sm">{{ doc.nom }}</span>
                  <span class="text-[10px] bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full font-bold uppercase">Optionnel</span>
                </div>
                <p *ngIf="doc.description" class="text-xs text-slate-500">{{ doc.description }}</p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input [placeholder]="'N° du document'" class="p-3 border border-slate-200 rounded-xl text-sm bg-white focus:ring-2 focus:ring-emerald-500/20 transition"
                    (input)="updateDocument(doc.id, 'numero_document', $event)">
                  <input type="date" class="p-3 border border-slate-200 rounded-xl text-sm bg-white focus:ring-2 focus:ring-emerald-500/20 transition"
                    (input)="updateDocument(doc.id, 'date_delivrance', $event)">
                </div>
              </div>
            </div>

            <div *ngIf="requiredDocuments.length === 0 && optionalDocuments.length === 0"
              class="text-center py-8 text-slate-400">
              <span class="text-3xl block mb-2">📋</span>
              Aucun document requis pour le moment.
            </div>

            <div class="flex justify-between pt-4">
              <button type="button" (click)="prevStep()" class="border border-slate-200 px-8 py-3 rounded-xl font-bold hover:bg-slate-50 transition text-slate-600">← Retour</button>
              <button type="button" (click)="nextStep()"
                class="bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-500/20">
                Suivant →
              </button>
            </div>
          </div>

          <!-- ═══════════════ STEP 6: Validation ═══════════════ -->
          <div *ngIf="step === 6" class="p-8 space-y-6 animate-fadeIn">
            <div class="flex items-center gap-3 mb-2">
              <div class="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center text-xl">🚀</div>
              <h2 class="text-2xl font-bold text-slate-900">Presque terminé !</h2>
            </div>

            <!-- Recap -->
            <div class="space-y-3">
              <div class="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p class="text-xs text-slate-400 uppercase tracking-wider font-bold mb-2">Récapitulatif</p>
                <div class="grid grid-cols-2 gap-y-2 text-sm">
                  <span class="text-slate-500">Boutique</span>
                  <span class="font-semibold text-slate-800">{{ configForm.get('shop_name')?.value }}</span>
                  <span class="text-slate-500">Domaine</span>
                  <span class="font-semibold text-slate-800">{{ configForm.get('shop_slug')?.value }}.yetufy.com</span>
                  <span class="text-slate-500">Email</span>
                  <span class="font-semibold text-slate-800">{{ configForm.get('contact_email')?.value }}</span>
                  <span class="text-slate-500">Logo</span>
                  <span class="font-semibold" [class.text-emerald-600]="logoPreview" [class.text-slate-400]="!logoPreview">
                    {{ logoPreview ? '✓ Ajouté' : '— Non ajouté' }}
                  </span>
                  <span class="text-slate-500">Documents</span>
                  <span class="font-semibold text-slate-800">{{ documentEntries.length }} fourni(s)</span>
                </div>
              </div>
            </div>

            <label class="flex items-start gap-3 p-4 rounded-2xl border border-slate-200 hover:border-emerald-300 cursor-pointer transition group">
              <input type="checkbox" formControlName="accept_terms"
                class="w-5 h-5 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500 mt-0.5 transition">
              <span class="text-sm text-slate-600 group-hover:text-slate-800 transition">
                J'accepte les <a href="#" class="text-emerald-600 font-semibold hover:underline">conditions générales d'utilisation</a>
                et la <a href="#" class="text-emerald-600 font-semibold hover:underline">politique de confidentialité</a>.
              </span>
            </label>

            <!-- Error message -->
            <div *ngIf="submitError" class="p-4 bg-red-50 border border-red-200 rounded-2xl text-sm text-red-700">
              <span class="font-bold">Erreur :</span> {{ submitError }}
            </div>

            <div class="flex justify-between pt-4 gap-4">
              <button type="button" (click)="prevStep()" class="border border-slate-200 px-8 py-3 rounded-xl font-bold hover:bg-slate-50 transition text-slate-600">← Retour</button>
              <button type="submit" [disabled]="submitting || !configForm.get('accept_terms')?.value"
                class="flex-1 bg-emerald-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2">
                <span *ngIf="!submitting">🚀 Lancer ma boutique</span>
                <span *ngIf="submitting" class="flex items-center gap-2">
                  <span class="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  Création en cours...
                </span>
              </button>
            </div>
          </div>

        </form>
      </div>
    </div>
  `,
  styles: [`
    .animate-fadeIn {
      animation: fadeIn 0.3s ease-out;
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class OnboardingConfigureComponent implements OnInit {
  step = 1;
  totalSteps = 6;
  stepLabels = ['Identité', 'Contact', 'Logo', 'Réseaux', 'Documents', 'Validation'];
  configForm: FormGroup;
  slugAvailable: boolean | null = null;
  slugChecking = false;
  submitting = false;
  submitError = '';
  loadingConfig = true;
  logoPreview: string | null = null;

  // Config data from API
  currencies: { code: string; symbol: string; name: string }[] = [];
  languages: { code: string; name: string }[] = [];
  countries: { iso2: string; name: string; phone_code: string }[] = [];
  requiredDocuments: DocumentType[] = [];
  optionalDocuments: DocumentType[] = [];

  // Document entries
  documentEntries: DocumentEntry[] = [];

  socialFields = [
    { field: 'facebook_url', icon: '📘', placeholder: 'https://facebook.com/votre-page', bgColor: '#e8f0fe' },
    { field: 'instagram_url', icon: '📸', placeholder: 'https://instagram.com/votre-compte', bgColor: '#fce4ec' },
    { field: 'twitter_url', icon: '🐦', placeholder: 'https://twitter.com/votre-compte', bgColor: '#e0f7fa' },
    { field: 'youtube_url', icon: '🎬', placeholder: 'https://youtube.com/votre-chaîne', bgColor: '#fbe9e7' },
    { field: 'tiktok_url', icon: '🎵', placeholder: 'https://tiktok.com/@votre-compte', bgColor: '#f3e5f5' },
  ];

  constructor(
    private fb: FormBuilder,
    private onboardingService: OnboardingService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.configForm = this.fb.group({
      shop_name: ['', [Validators.required, Validators.minLength(3)]],
      shop_slug: ['', [Validators.required, Validators.pattern(/^[a-z0-9-]+$/)]],
      shop_description: [''],
      contact_email: ['', [Validators.required, Validators.email]],
      contact_phone: [''],
      phone_code: ['+243'],
      password: ['', [Validators.required, Validators.minLength(8)]],
      currency: ['CDF'],
      language: ['fr'],
      // Social
      facebook_url: [''],
      instagram_url: [''],
      twitter_url: [''],
      youtube_url: [''],
      tiktok_url: [''],
      // Terms
      accept_terms: [false, Validators.requiredTrue]
    });
  }

  ngOnInit(): void {
    const planId = this.onboardingService.getData().plan_id;
    if (!planId) {
      this.router.navigate(['/devenir-vendeur/plans']);
      return;
    }

    // Load configuration data (currencies, languages, documents) in parallel
    this.loadingConfig = true;
    this.onboardingService.getConfigureData(planId).subscribe({
      next: (data: ConfigureData) => {
        this.currencies = data.currencies || [];
        this.languages = data.languages || [];
        this.countries = data.countries || [];
        this.requiredDocuments = data.requiredDocuments || [];
        this.optionalDocuments = data.optionalDocuments || [];

        // Initialize document entries for required docs
        this.documentEntries = this.requiredDocuments.map(doc => ({
          type_document_id: doc.id,
          numero_document: '',
          date_delivrance: '',
          date_expiration: '',
          lieu_delivrance: '',
          autorite_delivrance: ''
        }));

        this.loadingConfig = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error loading config:', err);
        // Continue anyway — fields will be empty but the form still works
        this.loadingConfig = false;
        this.cdr.detectChanges();
      }
    });

    // Slug validation with debounce
    this.configForm.get('shop_slug')?.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(slug => {
        if (!slug || slug.length < 3) {
          this.slugAvailable = null;
          this.slugChecking = false;
          this.cdr.detectChanges();
          return of(null);
        }
        this.slugChecking = true;
        this.cdr.detectChanges();
        return this.onboardingService.checkDomain(slug);
      })
    ).subscribe({
      next: (res: any) => {
        if (res) {
          this.slugAvailable = res.available;
          if (res.cleaned_slug && res.cleaned_slug !== this.configForm.get('shop_slug')?.value) {
            this.configForm.patchValue({ shop_slug: res.cleaned_slug }, { emitEvent: false });
          }
        }
        this.slugChecking = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.slugAvailable = false;
        this.slugChecking = false;
        this.cdr.detectChanges();
      }
    });

    // Auto-generate slug from shop name
    this.configForm.get('shop_name')?.valueChanges.subscribe(name => {
      if (name) {
        const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        this.configForm.patchValue({ shop_slug: slug }, { emitEvent: true });
      }
    });
  }

  // ── Navigation ──
  nextStep(): void {
    if (this.step < this.totalSteps) {
      this.step++;
      this.cdr.detectChanges();
    }
  }

  prevStep(): void {
    if (this.step > 1) {
      this.step--;
      this.cdr.detectChanges();
    }
  }

  goToStep(s: number): void {
    if (s < this.step) {
      this.step = s;
      this.cdr.detectChanges();
    }
  }

  // ── Logo ──
  onLogoSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input?.files?.[0];
    if (!file) return;

    // Size check (2MB)
    if (file.size > 2 * 1024 * 1024) {
      alert('Le fichier est trop volumineux (max 2 Mo).');
      return;
    }

    this.onboardingService.updateData({ logo: file });

    // Generate preview
    const reader = new FileReader();
    reader.onload = () => {
      this.logoPreview = reader.result as string;
      this.cdr.detectChanges();
    };
    reader.readAsDataURL(file);
  }

  removeLogo(): void {
    this.logoPreview = null;
    this.onboardingService.updateData({ logo: null });
    this.cdr.detectChanges();
  }

  // ── Documents ──
  updateDocument(typeDocId: string, field: string, event: Event): void {
    const value = (event.target as HTMLInputElement).value;

    const existing = this.documentEntries.find(d => d.type_document_id === typeDocId);
    if (existing) {
      (existing as any)[field] = value;
    } else {
      const entry: DocumentEntry = { type_document_id: typeDocId };
      (entry as any)[field] = value;
      this.documentEntries.push(entry);
    }
  }

  // ── Submit ──
  onSubmit(): void {
    if (!this.configForm.get('accept_terms')?.value) return;

    this.submitting = true;
    this.submitError = '';
    this.cdr.detectChanges();

    // Merge form values + document entries
    const formValues = {
      ...this.configForm.value,
      documents: this.documentEntries.filter(d => d.numero_document || d.date_delivrance)
    };

    this.onboardingService.submit(formValues).subscribe({
      next: (res) => {
        if (res?.payment_required) {
          this.submitting = false;
          this.cdr.detectChanges();
          this.router.navigate(['/devenir-vendeur/paiement']);
          return;
        }

        this.router.navigate(['/devenir-vendeur/success'], {
          queryParams: {
            tenant: res?.tenant?.slug ?? res?.tenant_slug,
            url: res?.tenant?.url,
            admin_url: res?.tenant?.admin_url,
          }
        });
      },
      error: (err) => {
        this.submitting = false;

        // Extract Laravel validation errors
        if (err?.error?.errors) {
          const allErrors = Object.values(err.error.errors).flat();
          this.submitError = (allErrors as string[]).join(' · ');
        } else if (err?.error?.message) {
          this.submitError = err.error.message;
        } else {
          this.submitError = 'Une erreur est survenue lors de la création de votre boutique. Veuillez réessayer.';
        }

        this.cdr.detectChanges();
      }
    });
  }
}
