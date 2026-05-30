import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private readonly tenantApiUrl = environment.tenantApiUrl;

  constructor(private http: HttpClient) { }

  getCategories(): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/product/category`);
  }

  getCategory(slug: string): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/product/category/${slug}`);
  }

  getCategoryProducts(slug: string, params?: any): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/product/category/${slug}/products`, { params });
  }
}
