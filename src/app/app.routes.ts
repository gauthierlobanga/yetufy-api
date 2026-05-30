import { Routes } from '@angular/router';
import { CentralLayoutComponent } from './layouts/central/central-layout.component';
import { AuthLayoutComponent } from './layouts/auth/split/auth-layout.component';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/auth/pages/login/login.component';
import { RegisterComponent } from './pages/auth/pages/register/register.component';
import { ConfirmPasswordComponent } from './pages/auth/pages/forgot-password/confirm.password.component';
import { VerifyEmailComponent } from './pages/auth/pages/verify-email/verify.email.component';
import { VendorLayoutComponent } from './layouts/vendor/vendor-layout.component';
import { MerchantDashboardComponent } from './pages/vendor/dashboard/merchant-dashboard.component';
import { VendorProductsComponent } from './pages/vendor/dashboard/pages/vendor-products.component';
import { VendorOrdersComponent } from './pages/vendor/dashboard/pages/vendor-orders.component';
import { VendorPaymentsComponent } from './pages/vendor/dashboard/pages/vendor-payments.component';
import { VendorStatisticsComponent } from './pages/vendor/dashboard/pages/vendor-statistics.component';
import { VendorSettingsComponent } from './pages/vendor/dashboard/pages/vendor-settings.component';
import { BlogComponent } from './pages/home/pages/blog/blog.component';
import { AppSidebar } from './shared/components/sidebar/app-sidebar';
import DashboardComponentSidebar from './pages/home/pages/test/dashboard.component';

export const routes: Routes = [

  // Dans app.routes.ts
  { path: 'sidebar-test', component: DashboardComponentSidebar },
  // --- Central App Routes ---
  {
    path: '',
    component: CentralLayoutComponent,
    children: [
      { path: '', component: HomeComponent },
      { path: 'blog', component: BlogComponent }, // Reuse Home as placeholder
      { path: 'pricing', component: HomeComponent },
      { path: 'produit', component: HomeComponent },
      { path: 'entreprise', component: HomeComponent },
    ]
  },

  // --- Auth Routes ---
  {
    path: 'auth',
    component: AuthLayoutComponent,
    children: [
      { path: 'login', component: LoginComponent },
      { path: 'register', component: RegisterComponent }, // Reuse Login as placeholder
      { path: 'forgot-password', component: ConfirmPasswordComponent },
      { path: 'verify-email', component: VerifyEmailComponent },
    ]
  },

  // --- Super Admin Dashboard ---

  // --- Vendor / Tenant Dashboard ---
  {
    path: 'vendor',
    component: VendorLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: MerchantDashboardComponent },
      { path: 'products', component: VendorProductsComponent },
      { path: 'orders', component: VendorOrdersComponent },
      { path: 'payments', component: VendorPaymentsComponent },
      { path: 'statistics', component: VendorStatisticsComponent },
      { path: 'settings', component: VendorSettingsComponent },
    ]
  },
  { path: 'merchant', redirectTo: 'vendor/dashboard' },

  // --- Tenant Public Shop ---
  {
    path: 'shop',
    loadComponent: () => import('./layouts/main/main-layout.component').then(m => m.MainLayoutComponent),
    children: [
      { path: '', loadComponent: () => import('./pages/vendor/shop/products/Index.component').then(m => m.ProductsIndexComponent) },
      { path: 'products', loadComponent: () => import('./pages/vendor/shop/products/Index.component').then(m => m.ProductsIndexComponent) },
      { path: 'products/:slug', loadComponent: () => import('./pages/vendor/shop/products/Show.component').then(m => m.ProductShowComponent) },
      { path: 'categories/:slug', loadComponent: () => import('./pages/vendor/shop/categories/Show.component').then(m => m.CategoryShowComponent) },
      { path: 'cart', loadComponent: () => import('./pages/vendor/shop/carts/Index.component').then(m => m.CartIndexComponent) },
      { path: 'checkout', loadComponent: () => import('./pages/vendor/shop/checkout/Index.component').then(m => m.CheckoutComponent) },
      { path: 'orders', loadComponent: () => import('./pages/vendor/shop/orders/Index.component').then(m => m.OrdersIndexComponent) },
      { path: 'orders/:id', loadComponent: () => import('./pages/vendor/shop/orders/Show.component').then(m => m.OrderShowComponent) },
      { path: 'loyalty', loadComponent: () => import('./pages/vendor/shop/loyalty/Index.component').then(m => m.LoyaltyComponent) },
      { path: 'wishlist', loadComponent: () => import('./pages/vendor/shop/wishlist/Index.component').then(m => m.WishlistComponent) },
      { path: 'returns', loadComponent: () => import('./pages/vendor/shop/returns/Index.component').then(m => m.ReturnsComponent) },
      { path: 'addresses', loadComponent: () => import('./pages/vendor/shop/addresses/Index.component').then(m => m.AddressesComponent) },
    ]
  },

  // --- Central Application: Vendor Onboarding ---
  {
    path: 'devenir-vendeur',
    children: [
      { path: '', redirectTo: 'plans', pathMatch: 'full' },
      { path: 'plans', loadComponent: () => import('./pages/vendor/onboarding/pages/plans.component').then(m => m.OnboardingPlansComponent) },
      { path: 'configurer', loadComponent: () => import('./pages/vendor/onboarding/pages/configure.component').then(m => m.OnboardingConfigureComponent) },
      { path: 'success', loadComponent: () => import('./pages/vendor/onboarding/pages/success.component').then(m => m.OnboardingSuccessComponent) },
    ]
  },

  { path: '**', redirectTo: '' }
];
