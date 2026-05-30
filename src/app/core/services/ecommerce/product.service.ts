import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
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

  getProducts(params?: Record<string, string | number | boolean | null | undefined>): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/product`, { params: this.query(params) });
  }

  getProduct(slug: string): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/product/${slug}`);
  }

  getFeaturedProducts(): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/product/featured`);
  }

  getRecentProducts(): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/product/recent`);
  }

  searchProducts(term: string): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/product/search`, { params: this.query({ q: term }) });
  }
}
