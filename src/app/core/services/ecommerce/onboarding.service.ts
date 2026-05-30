import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';

export interface Plan {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  interval: string;
  formatted_price: string;
  features: string[];
  limits: Record<string, string>;
  is_featured?: boolean;
  is_recommended?: boolean;
  badge?: string;
  badge_color?: string;
  button_text?: string;
  trial_days?: number;
  highlight?: string;
}

export interface DocumentType {
  id: string;
  code: string;
  nom: string;
  description: string;
  est_obligatoire: boolean;
  forme_juridique?: string;
}

export interface DocumentEntry {
  type_document_id: string;
  numero_document?: string;
  date_delivrance?: string;
  date_expiration?: string;
  lieu_delivrance?: string;
  autorite_delivrance?: string;
}

export interface ConfigureData {
  plan: { id: string; name: string; formatted_price: string; price: number };
  currencies: { code: string; symbol: string; name: string }[];
  languages: { code: string; name: string }[];
  countries: { iso2: string; name: string; phone_code: string }[];
  requiredDocuments: DocumentType[];
  optionalDocuments: DocumentType[];
}

export interface OnboardingData {
  plan_id: string | null;
  shop_name: string;
  shop_slug: string;
  shop_description: string;
  contact_email: string;
  contact_phone: string;
  phone_code: string;
  password?: string;
  currency: string;
  language: string;
  logo: File | null;
  facebook_url: string;
  instagram_url: string;
  twitter_url: string;
  youtube_url: string;
  tiktok_url: string;
  documents: DocumentEntry[];
  accept_terms: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class OnboardingService {
  private readonly apiUrl = environment.apiUrl;
  
  private onboardingData = new BehaviorSubject<OnboardingData>({
    plan_id: null,
    shop_name: '',
    shop_slug: '',
    shop_description: '',
    contact_email: '',
    contact_phone: '',
    phone_code: '+243',
    logo: null,
    currency: 'CDF',
    language: 'fr',
    facebook_url: '',
    instagram_url: '',
    twitter_url: '',
    youtube_url: '',
    tiktok_url: '',
    documents: [],
    accept_terms: false
  });

  onboardingData$ = this.onboardingData.asObservable();

  constructor(private http: HttpClient) {}

  getPlans(): Observable<Plan[]> {
    return this.http.get<any>(`${this.apiUrl}/plans`).pipe(
      map(res => {
        const plans = Array.isArray(res) ? res : (res?.plans ?? res?.data?.plans ?? []);
        return plans.map((plan: any) => ({
          ...plan,
          price: Number(plan.price ?? 0),
          features: Array.isArray(plan.features) ? plan.features : [],
          limits: plan.limits && typeof plan.limits === 'object' ? plan.limits : {},
        }));
      })
    );
  }

  /** Charge les données de configuration (devises, langues, documents, plan sélectionné) */
  getConfigureData(planId: string): Observable<ConfigureData> {
    return this.http.get<ConfigureData>(`${this.apiUrl}/devenir-vendeur/configurer`, {
      params: { plan_id: planId }
    });
  }

  checkDomain(slug: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/devenir-vendeur/check-domain`, { slug });
  }

  updateData(data: Partial<OnboardingData>): void {
    this.onboardingData.next({ ...this.onboardingData.value, ...data });
  }

  getData(): OnboardingData {
    return this.onboardingData.value;
  }

  submit(formValues: Record<string, any>): Observable<any> {
    const storedData = this.onboardingData.value;
    const formData = new FormData();

    // Champs texte simples
    formData.append('plan_id', storedData.plan_id || '');
    formData.append('shop_name', formValues['shop_name'] || storedData.shop_name);
    formData.append('shop_slug', formValues['shop_slug'] || storedData.shop_slug);
    formData.append('shop_description', formValues['shop_description'] || storedData.shop_description || '');
    formData.append('contact_email', formValues['contact_email'] || storedData.contact_email);
    formData.append('contact_phone', formValues['contact_phone'] || storedData.contact_phone || '');
    formData.append('phone_code', formValues['phone_code'] || storedData.phone_code || '+243');
    formData.append('password', formValues['password'] || '');
    formData.append('currency', formValues['currency'] || storedData.currency || 'CDF');
    formData.append('language', formValues['language'] || storedData.language || 'fr');
    formData.append('accept_terms', formValues['accept_terms'] ? '1' : '0');

    // Réseaux sociaux
    formData.append('facebook_url', formValues['facebook_url'] || '');
    formData.append('instagram_url', formValues['instagram_url'] || '');
    formData.append('twitter_url', formValues['twitter_url'] || '');
    formData.append('youtube_url', formValues['youtube_url'] || '');
    formData.append('tiktok_url', formValues['tiktok_url'] || '');

    // Logo
    const logo = storedData.logo;
    if (logo instanceof File) {
      formData.append('logo', logo);
    }

    // Documents légaux
    const documents: DocumentEntry[] = formValues['documents'] || storedData.documents || [];
    documents.forEach((doc, index) => {
      if (doc.type_document_id) {
        formData.append(`documents[${index}][type_document_id]`, doc.type_document_id);
        if (doc.numero_document) formData.append(`documents[${index}][numero_document]`, doc.numero_document);
        if (doc.date_delivrance) formData.append(`documents[${index}][date_delivrance]`, doc.date_delivrance);
        if (doc.date_expiration) formData.append(`documents[${index}][date_expiration]`, doc.date_expiration);
        if (doc.lieu_delivrance) formData.append(`documents[${index}][lieu_delivrance]`, doc.lieu_delivrance);
        if (doc.autorite_delivrance) formData.append(`documents[${index}][autorite_delivrance]`, doc.autorite_delivrance);
      }
    });

    return this.http.post(`${this.apiUrl}/devenir-vendeur/store`, formData);
  }
}
