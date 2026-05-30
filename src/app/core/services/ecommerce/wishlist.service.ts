import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  private readonly tenantApiUrl = environment.tenantApiUrl;
  private wishlistSubject = new BehaviorSubject<any[]>([]);
  wishlist$ = this.wishlistSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadWishlist();
  }

  loadWishlist(): void {
    this.http.get<any[]>(`${this.tenantApiUrl}/wishlist`).subscribe({
      next: (items) => this.wishlistSubject.next(items),
      error: () => this.wishlistSubject.next([])
    });
  }

  toggleWishlist(productId: string | number): Observable<any> {
    return this.http.post(`${this.tenantApiUrl}/wishlist/toggle/${productId}`, {}).pipe(
      tap(() => this.loadWishlist())
    );
  }

  clearWishlist(): Observable<any> {
    return this.http.delete(`${this.tenantApiUrl}/wishlist`).pipe(
      tap(() => this.wishlistSubject.next([]))
    );
  }
}
