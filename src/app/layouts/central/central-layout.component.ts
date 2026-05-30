// central-layout.component.ts
import { Component, OnInit, Renderer2, Inject, PLATFORM_ID } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';

@Component({
  selector: 'app-central-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './central-layout.component.html',
  styles: [`
    :host { display: block; }
    @keyframes slideDown {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-slideDown { animation: slideDown 0.2s ease-out; }
  `]
})
export class CentralLayoutComponent implements OnInit {
  navItems = [
    {
      label: 'Choisir Yetufy',
      link: '/',
      dropdown: [
        {
          category: 'Plateforme',
          items: [
            { label: 'Pourquoi nous ?', description: 'Découvrez notre vision et notre engagement.', icon: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z', link: '/why-us' },
            { label: 'Témoignages', description: 'Histoires de succès de nos marchands.', icon: 'M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z', link: '/testimonials' },
            { label: 'Écosystème', description: 'Un réseau de partenaires pour votre croissance.', icon: 'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9', link: '/ecosystem' },
          ]
        },
        {
          category: 'Confiance',
          items: [
            { label: 'Sécurité & Fiabilité', description: 'Infrastructure certifiée et protection des données.', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', link: '/security' },
            { label: 'Tarification', description: 'Des plans flexibles pour toutes les tailles.', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.59 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.59-1M12 16v1m-7-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z', link: '/pricing' },
          ]
        }
      ]
    },
    {
      label: 'Produit',
      link: '/produit',
      dropdown: [
        {
          category: 'Commerce',
          items: [
            { label: 'Marketplace', description: 'Gérez des milliers de vendeurs avec facilité.', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z', link: '/produit/marketplace' },
            { label: 'Gestion Stocks', description: 'Contrôle précis de l\'inventaire global.', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4', link: '/produit/inventory' },
            { label: 'Marketing & SEO', description: 'Outils puissants pour attirer plus de clients.', icon: 'M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A2.401 2.401 0 013 11.286V5.871c0-.918.452-1.758 1.208-2.256 1.25-.823 2.768-.27 3.39 1.127l.86 1.93a2.4 2.4 0 01.31 1.05v3.425a2.4 2.4 0 01-.31 1.05l-.86 1.93a1.76 1.76 0 01-3.161.05z', link: '/produit/marketing' },
          ]
        },
        {
          category: 'Technologie',
          items: [
            { label: 'Paiements', description: 'Solutions de paiement sécurisées et rapides.', icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z', link: '/produit/payments' },
            { label: 'Analytics', description: 'Tableaux de bord détaillés en temps réel.', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', link: '/produit/analytics' },
            { label: 'App Store', description: 'Étendez les capacités avec nos extensions.', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253', link: '/produit/apps' },
          ]
        }
      ]
    },
    { label: 'Facturation', link: '/pricing' },
    { label: 'Entreprise', link: '/entreprise' },
  ];

  footerProduct = [
    { label: 'Features', link: '#' },
    { label: 'Pricing', link: '#' },
    { label: 'API', link: '#' },
    { label: 'Integrations', link: '#' },
  ];

  footerCompany = [
    { label: 'About', link: '#' },
    { label: 'Careers', link: '#' },
    { label: 'Press', link: '#' },
    { label: 'Contact', link: '#' },
  ];

  footerResources = [
    { label: 'Documentation', link: '#' },
    { label: 'Community', link: '#' },
    { label: 'Help Center', link: '#' },
    { label: 'Status', link: '#' },
  ];

  socials = [
    {
      name: 'Twitter',
      link: '#',
      icon: `<path d="M22.46 6c-.85.38-1.78.64-2.76.76a4.92 4.92 0 0 0 2.14-2.73 9.8 9.8 0 0 1-3.15 1.2 4.9 4.9 0 0 0-8.33 4.47A13.9 13.9 0 0 1 1.64 4.16a4.88 4.88 0 0 0 1.52 6.54A4.86 4.86 0 0 1 .9 10v.06a4.89 4.89 0 0 0 3.92 4.8 4.93 4.93 0 0 1-2.2.08 4.9 4.9 0 0 0 4.57 3.4A9.84 9.84 0 0 1 0 21.54a13.88 13.88 0 0 0 7.55 2.21c9.06 0 14-7.5 14-14v-.64A10.02 10.02 0 0 0 24 4.56a9.8 9.8 0 0 1-2.54.7z"/>`,
    },
  ];

  isMenuOpen = false;
  isDark = false;
  isScrolled = false;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private renderer: Renderer2,
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initTheme();
    this.initScrollListener();
  }

  private initScrollListener(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.renderer.listen('window', 'scroll', () => {
        this.isScrolled = window.scrollY >50;
      });
    }
  }

  toggleDarkMode(): void {
    this.setDark(!this.isDark);
  }

  handleStartFree(): void {
    if (isPlatformBrowser(this.platformId)) {
      const token = localStorage.getItem('auth_token');
      const authUser = localStorage.getItem('auth_user');

      if (!token || !authUser) {
        this.router.navigate(['/auth/register']);
        return;
      }

      try {
        const user = JSON.parse(authUser);
        const hasShop = user?.tenants?.length > 0;

        if (hasShop) {
          this.router.navigate(['/vendor/dashboard']);
        } else {
          this.router.navigate(['/devenir-vendeur/plans']);
        }
      } catch (e) {
        this.router.navigate(['/auth/register']);
      }
    } else {
      this.router.navigate(['/auth/register']);
    }
  }

  private initTheme(): void {
    if (isPlatformBrowser(this.platformId)) {
      const stored = localStorage.getItem('theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (stored === 'dark' || (!stored && prefersDark)) {
        this.setDark(true);
      } else {
        this.setDark(false);
      }
    } else {
      // Valeur par défaut pour le serveur (light mode)
      this.isDark = false;
    }
  }

  private setDark(enable: boolean): void {
    this.isDark = enable;
    if (isPlatformBrowser(this.platformId)) {
      if (enable) {
        this.renderer.addClass(this.document.documentElement, 'dark');
        localStorage.setItem('theme', 'dark');
      } else {
        this.renderer.removeClass(this.document.documentElement, 'dark');
        localStorage.setItem('theme', 'light');
      }
    }
  }
}

