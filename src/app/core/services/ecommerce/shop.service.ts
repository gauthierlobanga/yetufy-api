import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ShopService {
  private readonly tenantApiUrl = environment.tenantApiUrl;

  constructor(private http: HttpClient) { }

  getShopInfo(): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/shop-info`);
  }

  getHeroContent(): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/shop/hero`);
  }

  getPromotions(): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/shop/promotions`);
  }
}
