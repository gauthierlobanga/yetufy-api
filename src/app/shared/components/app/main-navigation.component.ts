import { HlmButton } from '@spartan-ng/helm/button';
// main-navigation.component.ts
import { Component, ElementRef, ViewChild, HostListener, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor, NgIf, NgTemplateOutlet } from '@angular/common';
import { NavItem } from './../../types/navigation.types';

@Component({
  selector: 'app-main-navigation',
  standalone: true,
  imports: [NgFor, NgIf, RouterLink, HlmButton, NgTemplateOutlet],
  templateUrl: './main-navigation.component.html',
})

export class MainNavigationComponent {
  readonly items = input<NavItem[]>([]);
  openIndex: number | null = null;
  private closeTimeout: any;

  openMenu(index: number) {
    if (this.items()[index]?.content) {
      this.clearCloseTimer();
      this.openIndex = index;
    }
  }

  closeMenu() {
    this.closeTimeout = setTimeout(() => {
      this.openIndex = null;
    }, 200);
  }

  clearCloseTimer() {
    if (this.closeTimeout) {
      clearTimeout(this.closeTimeout);
      this.closeTimeout = null;
    }
  }
}
