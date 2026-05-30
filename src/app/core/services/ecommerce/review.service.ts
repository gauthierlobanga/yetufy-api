import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ReviewService {
  private readonly tenantApiUrl = environment.tenantApiUrl;

  constructor(private http: HttpClient) { }

  getProductReviews(productId: string | number): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/product/${productId}/reviews`);
  }

  submitReview(productId: string | number, payload: any): Observable<any> {
    return this.http.post(`${this.tenantApiUrl}/product/${productId}/reviews`, payload);
  }

  getMyReviews(): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/my-reviews`);
  }
}
