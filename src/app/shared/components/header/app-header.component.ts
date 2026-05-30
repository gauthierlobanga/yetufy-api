
// src/app/shared/components/header/app-header.component.ts
import {
  Component, HostListener, inject, ChangeDetectionStrategy,
  input
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor, NgIf, NgTemplateOutlet } from '@angular/common';
// import { HlmButtonDirective } from '@spartan-ng/ui-button-helm';
// import { HlmIconComponent } from '@spartan-ng/ui-icon-helm'; // si installé, sinon utiliser SVG inline
// import { AppLogoComponent } from '../app-logo/app-logo.component'; // à créer ou remplacer par un SVG
// import { MainNavigationComponent } from './main-navigation.component';
// import { MobileNavigationComponent } from './mobile-navigation.component';
// import { HeaderActionsComponent } from './header-actions.component';
// import { UserNavigationComponent } from './user-navigation.component';
import { NavItem } from '../../types/navigation.types';
import { HlmSheetImports } from '@spartan-ng/helm/sheet';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    NgIf, RouterLink,
    HlmSheetImports,
 // suppose qu'on a un composant logo
  ],
  templateUrl: './app-header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppHeaderComponent {
  readonly isTenant = input(false);
  readonly authUser = input<any>(null); // simplifié : objet User ou null
  readonly mainNavItems = input<NavItem[]>([]);
  readonly loginLink = input('/auth/login');
  readonly registerLink = input('/auth/register');
  readonly homeLink = input('/');

  // gestion du sheet (mobile)
  sheet: any;
}
