import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CheckoutService {
  private readonly tenantApiUrl = environment.tenantApiUrl;

  constructor(private http: HttpClient) { }

  getCheckoutDetails(): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/checkout`);
  }

  placeOrder(payload: any): Observable<any> {
    return this.http.post(`${this.tenantApiUrl}/checkout/place-order`, payload);
  }

  validateCoupon(code: string): Observable<any> {
    return this.http.post(`${this.tenantApiUrl}/checkout/validate-coupon`, { code });
  }

  getShippingMethods(): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/checkout/shipping-methods`);
  }

  getPaymentMethods(): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/checkout/payment-methods`);
  }
}
