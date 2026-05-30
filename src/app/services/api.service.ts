import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface RegisterPayload extends AuthCredentials {
  name: string;
  password_confirmation: string;
}

export interface VendorRegistrationPayload {
  plan_id: string;
  shop_name: string;
  shop_slug: string;
  shop_description?: string;
  contact_email: string;
  contact_phone?: string;
  phone_code?: string;
  currency?: string;
  language?: string;
  accept_terms: boolean;
  [key: string]: unknown;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly apiUrl = environment.apiUrl;
  private readonly tenantApiUrl = environment.tenantApiUrl;

  constructor(private http: HttpClient) { }

  private storage(): Storage | null {
    return typeof localStorage !== 'undefined' ? localStorage : null;
  }

  private persistSession(response: any): void {
    const storage = this.storage();
    const token = response?.access_token;

    if (storage && token) {
      storage.setItem('auth_token', token);
      storage.setItem('auth_user', JSON.stringify(response.user ?? null));

      const tenant = this.firstTenant(response.user);
      if (tenant?.slug) {
        storage.setItem('tenant_slug', tenant.slug);
      }
    }
  }

  firstTenant(user: any): any | null {
    const tenants = user?.tenants;

    if (Array.isArray(tenants)) {
      return tenants.find((tenant) => tenant?.pivot?.is_owner) ?? tenants[0] ?? null;
    }

    return null;
  }

  private query(params?: Record<string, string | number | boolean | null | undefined>): HttpParams {
    let httpParams = new HttpParams();

    Object.entries(params ?? {}).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== '') {
        httpParams = httpParams.set(key, String(value));
      }
    });

    return httpParams;
  }

  getHome(): Observable<any> {
    return this.http.get(`${this.apiUrl}/`);
  }

  getBlogPosts(): Observable<any> {
    return this.http.get(`${this.apiUrl}/blog`);
  }

  login(credentials: AuthCredentials, tenant = false): Observable<any> {
    return new Observable(observer => {
      this.http.post(`${tenant ? this.tenantApiUrl : this.apiUrl}/login`, credentials).subscribe({
        next: response => {
          this.persistSession(response);
          observer.next(response);
          observer.complete();
        },
        error: error => observer.error(error),
      });
    });
  }

  register(payload: RegisterPayload, tenant = false): Observable<any> {
    return new Observable(observer => {
      this.http.post(`${tenant ? this.tenantApiUrl : this.apiUrl}/register`, payload).subscribe({
        next: response => {
          this.persistSession(response);
          observer.next(response);
          observer.complete();
        },
        error: error => observer.error(error),
      });
    });
  }

  logout(tenant = false): Observable<any> {
    return new Observable(observer => {
      this.http.post(`${tenant ? this.tenantApiUrl : this.apiUrl}/logout`, {}).subscribe({
        next: response => {
          const storage = this.storage();
          storage?.removeItem('auth_token');
          storage?.removeItem('auth_user');
          observer.next(response);
          observer.complete();
        },
        error: error => observer.error(error),
      });
    });
  }

  me(tenant = false): Observable<any> {
    return this.http.get(`${tenant ? this.tenantApiUrl : this.apiUrl}/user`);
  }

  getPlans(): Observable<any> {
    return this.http.get(`${this.apiUrl}/plans`);
  }

  getVendorConfiguration(planId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/devenir-vendeur/configurer`, {
      params: this.query({ plan_id: planId }),
    });
  }

  createShop(payload: VendorRegistrationPayload | FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/devenir-vendeur/store`, payload);
  }

  checkDomain(slug: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/devenir-vendeur/check-domain`, { slug });
  }

  suggestDomain(shopName: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/devenir-vendeur/suggest-domain`, { shop_name: shopName });
  }

  getTenantHome(): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/`);
  }

  getProducts(params?: Record<string, string | number | boolean | null | undefined>): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/product`, { params: this.query(params) });
  }

  getProduct(slug: string): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/product/${slug}`);
  }

  getCategories(): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/product/category`);
  }

  getCategory(slug: string): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/product/category/${slug}`);
  }

  getCart(): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/cart`);
  }

  addToCart(productId: string, payload: Record<string, unknown> = {}): Observable<any> {
    return this.http.post(`${this.tenantApiUrl}/cart/add/${productId}`, payload);
  }

  getVendorDashboard(): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/vendor/dashboard`);
  }

  getVendorProducts(): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/vendor/products`);
  }

  getVendorOrders(params?: Record<string, string | number | boolean | null | undefined>): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/vendor/orders`, { params: this.query(params) });
  }

  getVendorPayments(params?: Record<string, string | number | boolean | null | undefined>): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/vendor/payments`, { params: this.query(params) });
  }

  getVendorSettings(): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/vendor/settings`);
  }

  updateVendorSettings(payload: object | FormData): Observable<any> {
    return this.http.put(`${this.tenantApiUrl}/vendor/settings`, payload);
  }

  getVendorStatistics(): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/vendor/statistics`);
  }
}
