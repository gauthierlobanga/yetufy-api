import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AddressService {
  private readonly tenantApiUrl = environment.tenantApiUrl;

  constructor(private http: HttpClient) { }

  getAddresses(): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/addresses`);
  }

  createAddress(payload: any): Observable<any> {
    return this.http.post(`${this.tenantApiUrl}/addresses`, payload);
  }

  updateAddress(id: string | number, payload: any): Observable<any> {
    return this.http.put(`${this.tenantApiUrl}/addresses/${id}`, payload);
  }

  deleteAddress(id: string | number): Observable<any> {
    return this.http.delete(`${this.tenantApiUrl}/addresses/${id}`);
  }

  setDefaultAddress(id: string | number): Observable<any> {
    return this.http.post(`${this.tenantApiUrl}/addresses/${id}/set-default`, {});
  }
}
