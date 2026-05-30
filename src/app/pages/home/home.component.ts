import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, DestroyRef, ElementRef, PLATFORM_ID, inject, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements AfterViewInit {
  private destroyRef = inject(DestroyRef);
  private platformId = inject(PLATFORM_ID);
  readonly heroSection = viewChild.required<ElementRef>('heroSection');
  readonly featuresSection = viewChild.required<ElementRef>('featuresSection');
  readonly pourTousSection = viewChild.required<ElementRef>('pourTousSection');
  readonly creerRapidementSection = viewChild.required<ElementRef>('creerRapidementSection');
  readonly vendezPartoutSection = viewChild.required<ElementRef>('vendezPartoutSection');
  readonly fiabiliteSection = viewChild.required<ElementRef>('fiabiliteSection');
  readonly stabiliteSection = viewChild.required<ElementRef>('stabiliteSection');
  readonly ctaFinalSection = viewChild.required<ElementRef>('ctaFinalSection');


   // ----------------------------------------------------------------------
  // Données existantes (complétées)
  // ----------------------------------------------------------------------
  features = [
    {
      title: 'Multi‑tenant architecture',
      description: 'Each seller gets their own storefront, product catalogue and order manager while you stay in full control.',
      icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10'
    },
    {
      title: 'Customisable storefronts',
      description: 'Choose from professional themes or tweak the CSS directly — your marketplace, your branding.',
      icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253'
    },
    {
      title: 'Automated payouts',
      description: 'Set your commission rules and let Yetufy handle vendor payments, invoices and tax calculations.',
      icon: 'M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z'
    },
    {
      title: 'Built‑in SEO & analytics',
      description: 'Every store is SEO‑optimised out of the box. Track sales, traffic and conversions from a single dashboard.',
      icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'
    },
    {
      title: 'Role‑based permissions',
      description: 'Invite team members, assign roles, and control exactly what they can see and do.',
      icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z'
    },
    {
      title: 'Developer friendly API',
      description: 'Extend your marketplace with webhooks, REST APIs and a growing library of plugins.',
      icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4'
    }
  ];

  steps = [
    { step: '1', title: 'Sign up', description: 'Create your Yetufy account and choose your marketplace subdomain.' },
    { step: '2', title: 'Customise', description: 'Pick a theme, set your commission rates and invite your first sellers.' },
    { step: '3', title: 'Launch & earn', description: 'Open your marketplace to the world and start earning from every sale.' }
  ];

  testimonials = [
    { initials: 'AL', name: 'Amélie Laurent', role: 'Founder, ModeCircular', text: 'Yetufy allowed us to open our sustainable fashion marketplace in less than a week. The multi‑tenant setup was incredibly smooth.' },
    { initials: 'JD', name: 'John Doe', role: 'CEO, HandmadeHub', text: 'We migrated 200 sellers from a custom platform to Yetufy. The automated payouts saved us 20 hours a month.' },
    { initials: 'MK', name: 'Marie Kondo', role: 'Marketplace lead, ArtLocal', text: 'The developer API is a game‑changer. We integrated our own mobile app in days, not months.' }
  ];

  plans = [
    {
      name: 'Starter',
      description: 'Perfect for getting started',
      price: '$0',
      features: ['Up to 10 sellers', '2% transaction fee', 'Basic storefront themes', 'Email support'],
      cta: 'Start free',
      popular: false
    },
    {
      name: 'Growth',
      description: 'For growing marketplaces',
      price: '$79',
      features: ['Unlimited sellers', '0% transaction fee', 'Premium themes', 'Priority support', 'Custom domain'],
      cta: 'Try 14 days free',
      popular: true
    },
    {
      name: 'Enterprise',
      description: 'For large-scale operations',
      price: 'Custom',
      features: ['Everything in Growth', 'Dedicated infrastructure', 'SLA', 'Custom integrations', 'Onboarding manager'],
      cta: 'Contact sales',
      popular: false
    }
  ];

  // ----------------------------------------------------------------------
  // Nouvelles données pour les sections ajoutées
  // ----------------------------------------------------------------------
  pourTousCards = [
    {
      title: 'Lancez-vous rapidement',
      desc: 'Jacki Prince a lancé **Guests on Earth** depuis chez elle. C\'est aujourd\'hui une entreprise de plus de 4 M$.',
      icon: 'M13 10V3L4 14h7v7l9-11h-7z' // Zap
    },
    {
      title: 'Voyez aussi grand que vous le souhaitez',
      desc: 'D\'une boutique ne proposant qu\'un seul produit, **Our Place** est devenue un empire des ustensiles de cuisine.',
      icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' // TrendingUp
    },
    {
      title: 'Passez au niveau supérieur',
      desc: 'Le fabricant de jouets emblématique vend désormais directement aux consommateurs. Le tout propulsé par Yetu.',
      icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' // Store
    }
  ];

  creerRapidementSteps = [
    { step: '01', title: 'Ajoutez votre premier produit' },
    { step: '02', title: 'Personnalisez votre boutique' },
    { step: '03', title: 'Configurez les paiements' }
  ];

  vendezPartoutItems = [
    'Boutique en ligne',
    'Points de vente physiques',
    'Réseaux sociaux',
    'Marketplaces'
  ];


  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const ctx = gsap.context(() => {
      this.initHeroAnimation();
      this.initScrollAnimations();
      this.initParallax();
      this.initFloatingEffects();
    });

    this.destroyRef.onDestroy(() => {
      ctx.revert();
      ScrollTrigger.getAll().forEach(t => t.kill());
    });
  }

  private initHeroAnimation(): void {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    tl.from('.hero-badge', { opacity: 0, y: 30, duration: 0.6 })
      .from('.hero-title', { opacity: 0, y: 80, scale: 0.96, duration: 1.0 }, '-=0.3')
      .from('.hero-subtitle', { opacity: 0, y: 40, duration: 0.8 }, '-=0.5')
      .from('.hero-actions', { opacity: 0, y: 30, duration: 0.7 }, '-=0.4')
      .from('.hero-stats', { opacity: 0, y: 40, duration: 0.8, stagger: 0.1 }, '-=0.3')
      .from('.hero-dashboard', { opacity: 0, y: 60, scale: 0.92, duration: 1.2 }, '-=0.5');
  }

  private initScrollAnimations(): void {
    // Titres et blocs qui apparaissent au scroll
    gsap.utils.toArray('.reveal-up').forEach((el: any) => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' },
        opacity: 0,
        y: 60,
        duration: 1,
        ease: 'power3.out',
      });
    });

    // Éléments en échelle
    gsap.utils.toArray('.reveal-scale').forEach((el: any) => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 85%' },
        opacity: 0,
        scale: 0.9,
        duration: 1,
        ease: 'power3.out',
      });
    });

    // Stagger pour les cartes
    gsap.utils.toArray('.stagger-cards').forEach((container: any) => {
      const cards = container.querySelectorAll('.card-item');
      gsap.from(cards, {
        scrollTrigger: { trigger: container, start: 'top 85%' },
        opacity: 0,
        y: 50,
        stagger: 0.12,
        duration: 0.9,
        ease: 'power3.out',
      });
    });
  }

  private initParallax(): void {
    // Déplacement lent des blobs du fond
    gsap.to('.hero-glow', {
      yPercent: 20,
      ease: 'none',
      scrollTrigger: { trigger: '.hero-section', scrub: true },
    });

    // Carte flottante
    gsap.to('.dashboard-floating', {
      yPercent: -10,
      ease: 'none',
      scrollTrigger: { trigger: '.hero-section', scrub: true },
    });
  }

  private initFloatingEffects(): void {
    // Orbites décoratives
    gsap.to('.floating-orb', {
      y: -15,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      stagger: 0.4,
    });
  }
}
