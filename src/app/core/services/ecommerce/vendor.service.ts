import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class VendorService {
  private readonly tenantApiUrl = environment.tenantApiUrl;

  constructor(private http: HttpClient) { }

  private query(params?: Record<string, string | number | boolean | null | undefined>): HttpParams {
    let httpParams = new HttpParams();
    Object.entries(params ?? {}).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== '') {
        httpParams = httpParams.set(key, String(value));
      }
    });
    return httpParams;
  }

  getDashboard(): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/vendor/dashboard`);
  }

  getProducts(params?: any): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/vendor/products`, { params: this.query(params) });
  }

  createProduct(payload: any): Observable<any> {
    return this.http.post(`${this.tenantApiUrl}/vendor/products`, payload);
  }

  updateProduct(id: string | number, payload: any): Observable<any> {
    return this.http.put(`${this.tenantApiUrl}/vendor/products/${id}`, payload);
  }

  deleteProduct(id: string | number): Observable<any> {
    return this.http.delete(`${this.tenantApiUrl}/vendor/products/${id}`);
  }

  getOrders(params?: any): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/vendor/orders`, { params: this.query(params) });
  }

  updateOrderStatus(id: string | number, status: string): Observable<any> {
    return this.http.put(`${this.tenantApiUrl}/vendor/orders/${id}/status`, { status });
  }

  getPayments(params?: any): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/vendor/payments`, { params: this.query(params) });
  }

  getStatistics(): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/vendor/statistics`);
  }

  getSettings(): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/vendor/settings`);
  }

  updateSettings(payload: any): Observable<any> {
    return this.http.put(`${this.tenantApiUrl}/vendor/settings`, payload);
  }
}
