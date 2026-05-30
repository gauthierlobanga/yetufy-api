import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private readonly tenantApiUrl = environment.tenantApiUrl;

  constructor(private http: HttpClient) { }

  getOrders(params?: any): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/orders`, { params });
  }

  getOrder(id: string | number): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/orders/${id}`);
  }

  trackOrder(numero: string): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/orders/track/${numero}`);
  }

  cancelOrder(id: string | number): Observable<any> {
    return this.http.post(`${this.tenantApiUrl}/orders/${id}/cancel`, {});
  }
}
