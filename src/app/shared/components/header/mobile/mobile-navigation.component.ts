// mobile-navigation.component.ts
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { NavItem } from '../../../types/navigation.types';

@Component({
  selector: 'app-mobile-navigation',
  standalone: true,
  imports: [NgFor, RouterLink],
  templateUrl: './mobile-navigation.component.html'
})
export class MobileNavigationComponent {
  readonly items = input<NavItem[]>([]);
}
