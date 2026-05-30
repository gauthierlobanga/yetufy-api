
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { OnboardingService, Plan } from '../../../../core/services/ecommerce/onboarding.service';

@Component({
  selector: 'app-onboarding-plans',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div
      class="relative isolate overflow-hidden min-h-screen bg-white dark:bg-[#020617] transition-colors duration-500"
    >
      <!-- Background -->
      <div class="absolute inset-0 -z-10 overflow-hidden">
        <div
          class="absolute top-0 left-1/2 -translate-x-1/2 h-150 w-150 rounded-full bg-emerald-500/10 blur-3xl"
        ></div>

        <div
          class="absolute bottom-0 right-0 h-125 w-125 rounded-full bg-cyan-500/10 blur-3xl"
        ></div>

        <div
          class="absolute top-1/3 left-0 h-125 w-125 rounded-full bg-teal-500/10 blur-3xl"
        ></div>

        <div
          class="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f010_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f010_1px,transparent_1px)] bg-size-[5rem_5rem] dark:bg-[linear-gradient(to_right,#1e293b20_1px,transparent_1px),linear-gradient(to_bottom,#1e293b20_1px,transparent_1px)]"
        ></div>
      </div>

      <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 lg:py-32">

        <!-- Header -->
        <div class="mx-auto max-w-4xl text-center">
          <div
            class="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-emerald-600 dark:text-emerald-300 backdrop-blur-xl"
          >
            <span class="relative flex h-2 w-2">
              <span
                class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"
              ></span>
              <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>

            Pricing plans
          </div>

          <h1
            class="mt-8 text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 dark:text-white"
          >
            Grow your
            <span
              class="bg-linear-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent"
            >
              marketplace
            </span>
            without limits
          </h1>

          <p
            class="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-400"
          >
            Start for free and scale as your business grows. Powerful infrastructure,
            premium tools, and everything you need to build a modern commerce platform.
          </p>

          <!-- Billing Toggle -->
          <div class="mt-12 flex items-center justify-center gap-4">
            <span
              class="text-sm font-semibold transition-colors"
              [class.text-slate-900]="!isAnnual"
              [class.dark:text-white]="!isAnnual"
              [class.text-slate-400]="isAnnual"
            >
              Monthly
            </span>

            <button
              (click)="toggleBilling()"
              class="relative h-8 w-16 rounded-full bg-slate-200 dark:bg-slate-800 transition-colors duration-300 focus:outline-none focus:ring-4 focus:ring-emerald-500/20"
            >
              <div
                class="absolute top-1 h-6 w-6 rounded-full bg-white shadow-lg transition-transform duration-300"
                [class.translate-x-8]="isAnnual"
                [class.translate-x-1]="!isAnnual"
              ></div>

              <div
                class="absolute inset-0 rounded-full"
                [class.bg-emerald-500]="isAnnual"
              ></div>
            </button>

            <div class="flex items-center gap-2">
              <span
                class="text-sm font-semibold transition-colors"
                [class.text-slate-900]="isAnnual"
                [class.dark:text-white]="isAnnual"
                [class.text-slate-400]="!isAnnual"
              >
                Annual
              </span>

              <span
                class="rounded-full bg-emerald-500 px-2 py-1 text-[10px] font-black uppercase tracking-widest text-white"
              >
                Save 20%
              </span>
            </div>
          </div>
        </div>

        <!-- Loading -->
        @if (loading) {
          <div class="flex flex-col items-center justify-center py-40">
            <div
              class="h-16 w-16 rounded-full border-4 border-slate-200 dark:border-slate-800 border-t-emerald-500 animate-spin"
            ></div>

            <p class="mt-6 text-sm font-medium text-slate-500 dark:text-slate-400">
              Loading plans...
            </p>
          </div>
        }

        <!-- Empty -->
        @else if (plans.length === 0) {
          <div
            class="mx-auto mt-20 max-w-lg rounded-[2rem] border border-slate-200/50 dark:border-slate-800/50 bg-white/70 dark:bg-slate-900/70 backdrop-blur-2xl p-10 text-center shadow-2xl"
          >
            <div
              class="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-slate-100 dark:bg-slate-800"
            >
              <svg
                class="h-10 w-10 text-slate-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2"
                />
              </svg>
            </div>

            <h3 class="mt-6 text-2xl font-bold text-slate-900 dark:text-white">
              No plans available
            </h3>

            <p class="mt-3 text-slate-500 dark:text-slate-400">
              {{ errorMessage || 'Please try again later.' }}
            </p>
          </div>
        }

        <!-- Pricing -->
        @else {
          <div class="mt-24 grid gap-8 lg:grid-cols-3 xl:grid-cols-4">

            @for (plan of plans; track plan.id) {

              <div
                class="group relative flex flex-col overflow-hidden rounded-[2rem] border border-slate-200/60 dark:border-slate-800/60 bg-white/70 dark:bg-slate-900/70 backdrop-blur-2xl p-8 shadow-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
                [class.border-emerald-500/40]="plan.is_featured"
              >

                <!-- Spotlight -->
                <div
                  class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                >
                  <div
                    class="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-emerald-500/10 to-transparent"
                  ></div>
                </div>

                <!-- Popular -->
                @if (plan.badge) {
                  <div
                    class="absolute right-6 top-6 rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-white shadow-lg"
                    [ngClass]="getBadgeColor(plan.badge_color)"
                  >
                    {{ plan.badge }}
                  </div>
                }

                <!-- Plan Header -->
                <div class="relative">
                  <h3 class="text-2xl font-bold text-slate-900 dark:text-white">
                    {{ plan.name }}
                  </h3>

                  <p
                    class="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400"
                  >
                    {{ plan.description }}
                  </p>
                </div>

                <!-- Price -->
                <div class="relative mt-10">
                  <div class="flex items-end gap-1">
                    <span
                      class="text-5xl font-black tracking-tight text-slate-900 dark:text-white"
                    >
                      {{ getDisplayPrice(plan) }}
                    </span>

                    @if (plan.price > 0) {
                      <span class="mb-1 text-lg font-semibold text-slate-400">
                        {{ plan.currency }}
                      </span>
                    }
                  </div>

                  @if (plan.price > 0) {
                    <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">
                      per {{ isAnnual ? 'year' : 'month' }}
                    </p>
                  } @else {
                    <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">
                      Free forever
                    </p>
                  }
                </div>

                <!-- CTA -->
                <button
                  (click)="selectPlan(plan)"
                  class="relative mt-10 overflow-hidden rounded-2xl px-6 py-4 font-bold transition-all duration-300"
                  [class.bg-emerald-500]="plan.is_featured"
                  [class.hover:bg-emerald-600]="plan.is_featured"
                  [class.text-white]="plan.is_featured"
                  [class.shadow-lg]="plan.is_featured"
                  [class.shadow-emerald-500/30]="plan.is_featured"
                  [class.bg-slate-900]="!plan.is_featured"
                  [class.dark:bg-white]="!plan.is_featured"
                  [class.text-white]="!plan.is_featured"
                  [class.dark:text-slate-900]="!plan.is_featured"
                >
                  <span class="relative z-10 flex items-center justify-center gap-2">
                    {{ plan.button_text || 'Get Started' }}

                    <svg
                      class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </span>
                </button>

                <!-- Features -->
                <div class="mt-10 border-t border-slate-200/60 dark:border-slate-800/60 pt-8">
                  <p
                    class="mb-5 text-xs font-black uppercase tracking-[0.2em] text-slate-400"
                  >
                    What's included
                  </p>

                  <ul class="space-y-4">
                    @for (feature of plan.features; track feature) {
                      <li class="flex items-start gap-3">
                        <div
                          class="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500"
                        >
                          <svg
                            class="h-3 w-3"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            stroke-width="3"
                          >
                            <path
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </div>

                        <span
                          class="text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                        >
                          {{ feature }}
                        </span>
                      </li>
                    }
                  </ul>
                </div>
              </div>
            }
          </div>
        }

        <!-- Bottom CTA -->
        <div class="mt-28 text-center">
          <div
            class="mx-auto max-w-3xl rounded-[2rem] border border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-900/60 backdrop-blur-2xl p-10 shadow-2xl"
          >
            <h2 class="text-3xl font-black text-slate-900 dark:text-white">
              Need something custom?
            </h2>

            <p class="mx-auto mt-4 max-w-2xl text-slate-500 dark:text-slate-400">
              Our enterprise solutions are designed for high-scale marketplaces,
              advanced infrastructure, and dedicated support.
            </p>

            <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#"
                class="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-emerald-500/30 transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-600"
              >
                Contact sales

                <svg
                  class="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </a>

              <a
                href="#"
                class="inline-flex items-center gap-2 rounded-2xl border border-slate-200 dark:border-slate-700 px-6 py-4 text-sm font-bold text-slate-700 dark:text-slate-200 transition-all duration-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Book a demo
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  `,
})
export class OnboardingPlansComponent implements OnInit {

  plans: Plan[] = [];
  loading = true;
  errorMessage = '';
  isAnnual = false;

  constructor(
    private onboardingService: OnboardingService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadPlans();
  }

  loadPlans(): void {
    this.loading = true;

    this.onboardingService.getPlans().subscribe({
      next: (res) => {
        this.plans = res;
        this.loading = false;
        this.cdr.detectChanges();
      },

      error: (err) => {
        console.error(err);

        this.errorMessage =
          err?.error?.message ||
          'Unable to load plans at the moment.';

        this.loading = false;

        this.cdr.detectChanges();

        if (err.status === 409) {
          this.router.navigate(['/vendor/dashboard']);
        }
      },
    });
  }

  toggleBilling(): void {
    this.isAnnual = !this.isAnnual;
  }

  getDisplayPrice(plan: Plan): string {

    if (plan.price === 0) {
      return '0';
    }

    if (this.isAnnual) {

      const annualPrice = Math.round(
        plan.price * 12 * 0.8
      );

      return annualPrice.toString();
    }

    return plan.price.toString();
  }

  getBadgeColor(color?: string): string {

    switch (color) {
      case 'amber':
        return 'bg-amber-500';

      case 'blue':
        return 'bg-blue-600';

      case 'purple':
        return 'bg-purple-600';

      case 'red':
        return 'bg-rose-600';

      default:
        return 'bg-emerald-500';
    }
  }

  selectPlan(plan: Plan): void {

    this.onboardingService.updateData({
      plan_id: plan.id,
      billing_cycle: this.isAnnual
        ? 'annual'
        : 'monthly',
    } as any);

    this.router.navigate([
      '/devenir-vendeur/configurer'
    ]);
  }
}
