import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly tenantApiUrl = environment.tenantApiUrl;
  private cartSubject = new BehaviorSubject<any>(null);
  cart$ = this.cartSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadCart();
  }

  loadCart(): void {
    this.http.get(`${this.tenantApiUrl}/cart`).subscribe({
      next: (cart) => this.cartSubject.next(cart),
      error: () => this.cartSubject.next(null)
    });
  }

  addToCart(productId: string | number, quantity: number = 1, options: any = {}): Observable<any> {
    return this.http.post(`${this.tenantApiUrl}/cart/add/${productId}`, { quantity, ...options }).pipe(
      tap((cart) => this.cartSubject.next(cart))
    );
  }

  updateQuantity(itemId: string | number, quantity: number): Observable<any> {
    return this.http.put(`${this.tenantApiUrl}/cart/item/${itemId}`, { quantity }).pipe(
      tap((cart) => this.cartSubject.next(cart))
    );
  }

  removeFromCart(itemId: string | number): Observable<any> {
    return this.http.delete(`${this.tenantApiUrl}/cart/item/${itemId}`).pipe(
      tap((cart) => this.cartSubject.next(cart))
    );
  }

  clearCart(): Observable<any> {
    return this.http.delete(`${this.tenantApiUrl}/cart`).pipe(
      tap(() => this.cartSubject.next(null))
    );
  }
}
