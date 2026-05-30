import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ReturnService {
  private readonly tenantApiUrl = environment.tenantApiUrl;

  constructor(private http: HttpClient) { }

  getReturns(): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/returns`);
  }

  getReturnDetails(id: string | number): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/returns/${id}`);
  }

  requestReturn(orderId: string | number, payload: any): Observable<any> {
    return this.http.post(`${this.tenantApiUrl}/orders/${orderId}/return`, payload);
  }
}
