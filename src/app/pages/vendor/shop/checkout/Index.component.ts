import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { CheckoutService } from '../../../../core/services/ecommerce/checkout.service';
import { CartService } from '../../../../core/services/ecommerce/cart.service';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="container mx-auto px-4 py-12">
      <h1 class="text-3xl font-bold mb-8">Finaliser la commande</h1>

      <div class="flex flex-col lg:flex-row gap-12" *ngIf="cart">
        <!-- Checkout Form -->
        <div class="flex-1">
          <form [formGroup]="checkoutForm" (ngSubmit)="onSubmit()" class="space-y-8">
            <section>
              <h2 class="text-xl font-bold mb-4">Informations de livraison</h2>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="space-y-2">
                  <label class="text-sm font-semibold">Nom complet</label>
                  <input formControlName="name" class="w-full p-2 border rounded focus:ring-2 focus:ring-emerald-500">
                </div>
                <div class="space-y-2">
                  <label class="text-sm font-semibold">Email</label>
                  <input formControlName="email" type="email" class="w-full p-2 border rounded focus:ring-2 focus:ring-emerald-500">
                </div>
                <div class="space-y-2 md:col-span-2">
                  <label class="text-sm font-semibold">Adresse</label>
                  <input formControlName="address" class="w-full p-2 border rounded focus:ring-2 focus:ring-emerald-500">
                </div>
                <div class="space-y-2">
                  <label class="text-sm font-semibold">Ville</label>
                  <input formControlName="city" class="w-full p-2 border rounded focus:ring-2 focus:ring-emerald-500">
                </div>
                <div class="space-y-2">
                  <label class="text-sm font-semibold">Code Postal</label>
                  <input formControlName="zip" class="w-full p-2 border rounded focus:ring-2 focus:ring-emerald-500">
                </div>
              </div>
            </section>

            <section>
              <h2 class="text-xl font-bold mb-4">Mode de Paiement</h2>
              <div class="space-y-4">
                <label class="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="radio" formControlName="payment_method" value="card">
                  <span>Carte Bancaire</span>
                </label>
                <label class="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="radio" formControlName="payment_method" value="cash">
                  <span>Paiement à la livraison</span>
                </label>
              </div>
            </section>

            <button type="submit" [disabled]="submitting || checkoutForm.invalid" class="w-full bg-emerald-600 text-white py-4 rounded-lg font-bold hover:bg-emerald-700 transition disabled:opacity-50">
              {{ submitting ? 'Traitement en cours...' : 'Payer ' + (cart.total | currency:'USD':'symbol':'1.0-0') }}
            </button>
          </form>
        </div>

        <!-- Order Summary -->
        <div class="w-full lg:w-1/3">
          <div class="bg-gray-50 p-6 rounded-xl border sticky top-8">
            <h2 class="text-xl font-bold mb-6">Votre commande</h2>
            <div class="space-y-4 mb-6">
              <div *ngFor="let item of cart.items" class="flex justify-between text-sm">
                <span class="text-gray-600">{{ item.quantity }}x {{ item.product.name }}</span>
                <span>{{ (item.product.price * item.quantity) | currency:'USD':'symbol':'1.0-0' }}</span>
              </div>
              <div class="border-t pt-4 flex justify-between font-bold">
                <span>Total</span>
                <span class="text-emerald-600">{{ cart.total | currency:'USD':'symbol':'1.0-0' }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class CheckoutComponent implements OnInit {
  cart: any = null;
  checkoutForm: FormGroup;
  submitting = false;

  constructor(
    private cartService: CartService,
    private checkoutService: CheckoutService,
    private fb: FormBuilder,
    private router: Router
  ) {
    this.checkoutForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      address: ['', Validators.required],
      city: ['', Validators.required],
      zip: ['', Validators.required],
      payment_method: ['card', Validators.required]
    });
  }

  ngOnInit(): void {
    this.cartService.cart$.subscribe(cart => {
      this.cart = cart;
      if (!cart || !cart.items?.length) {
        this.router.navigate(['/shop/cart']);
      }
    });
  }

  onSubmit(): void {
    if (this.checkoutForm.invalid) return;
    this.submitting = true;
    this.checkoutService.placeOrder(this.checkoutForm.value).subscribe({
      next: (res) => {
        this.cartService.clearCart().subscribe();
        this.router.navigate(['/shop/orders', res.id]);
      },
      error: () => {
        this.submitting = false;
        alert('Une erreur est survenue lors de la commande.');
      }
    });
  }
}
