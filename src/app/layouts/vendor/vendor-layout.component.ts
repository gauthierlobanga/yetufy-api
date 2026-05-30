import { Component, OnInit, Renderer2, Inject, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Router, RouterOutlet } from '@angular/router';
import { AppSidebar } from '../../shared/components/sidebar/app-sidebar';
import { HlmSidebarService } from '@spartan-ng/helm/sidebar';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideMenu, lucideSun, lucideMoon } from '@ng-icons/lucide';

@Component({
  selector: 'app-merchant-layout',
  standalone: true,
  imports: [RouterOutlet, AppSidebar, NgIcon],
  templateUrl: './vendor-layout.component.html',
  providers: [
    provideIcons({ lucideMenu, lucideSun, lucideMoon })
  ]
})
export class VendorLayoutComponent implements OnInit {
  isDark = false;
  userName = 'Vendor';
  storeName = 'Boutique';

  private sidebarService = inject(HlmSidebarService);

 navItems = [
      {
        label: 'Dashboard',
        link: '/vendor/dashboard',
        icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2z'
      },
      {
        label: 'Products',
        link: '/vendor/products',
        icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4'
      },
      {
        label: 'Orders',
        link: '/vendor/orders',
        icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01'
      },
      {
        label: 'Payments',
        link: '/vendor/payments',
        icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z'
      },
      {
        label: 'Statistics',
        link: '/vendor/statistics',
        icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'
      },
      {
        label: 'Settings',
        link: '/vendor/settings',
        icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z'
      }
    ];

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private renderer: Renderer2,
    private router: Router,
  ) {}

  ngOnInit(): void {
    // Votre logique de chargement du thème et de l'utilisateur
    const storage = typeof localStorage !== 'undefined' ? localStorage : null;
    const stored = storage?.getItem('theme');
    const authUser = storage?.getItem('auth_user');

    if (!storage?.getItem('auth_token')) {
      this.router.navigateByUrl('/auth/login');
      return;
    }

    if (authUser) {
      try {
        const user = JSON.parse(authUser);
        this.userName = user?.name ?? this.userName;
        this.storeName = user?.tenants?.[0]?.raison_sociale ?? user?.tenants?.[0]?.name ?? this.storeName;
      } catch {
        this.userName = 'Vendor';
      }
    }

    if (stored === 'dark' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      this.setDark(true);
    }
  }

  toggleDarkMode(): void {
    this.setDark(!this.isDark);
  }

  private setDark(enable: boolean): void {
    this.isDark = enable;
    if (enable) {
      this.renderer.addClass(this.document.documentElement, 'dark');
      localStorage?.setItem('theme', 'dark');
    } else {
      this.renderer.removeClass(this.document.documentElement, 'dark');
      localStorage?.setItem('theme', 'light');
    }
  }

  toggleSidebar(): void {
    this.sidebarService.toggleSidebar();
  }
}


