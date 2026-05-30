import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LoyaltyService {
  private readonly tenantApiUrl = environment.tenantApiUrl;

  constructor(private http: HttpClient) { }

  getLoyaltyPoints(): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/loyalty/points`);
  }

  getLoyaltyHistory(): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/loyalty/history`);
  }

  getRewards(): Observable<any> {
    return this.http.get(`${this.tenantApiUrl}/loyalty/rewards`);
  }

  redeemReward(rewardId: string | number): Observable<any> {
    return this.http.post(`${this.tenantApiUrl}/loyalty/redeem/${rewardId}`, {});
  }
}
