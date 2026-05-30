import { RouterLink } from '@angular/router';
import { HlmNavigationMenuImports } from './../../../../../libs/ui/navigation-menu/src/index';
import { HlmMenubarImports } from './../../../../../libs/ui/menubar/src/index';
import { HlmAvatarImports } from './../../../../../libs/ui/avatar/src/index';
// user-navigation.component.ts
import { Component, input } from '@angular/core';
import { NgIf } from '@angular/common';
import { HlmButtonImports } from '@spartan-ng/helm/button';
// import { HlmButtonDirective } from '@spartan-ng/ui-button-helm';

@Component({
  selector: 'app-user-navigation',
  standalone: true,
  imports: [
    RouterLink,
    HlmButtonImports,
    HlmAvatarImports,
    HlmNavigationMenuImports,
    HlmMenubarImports,
  ],
  templateUrl: './user-navigation.component.html'
})
export class UserNavigationComponent {
  readonly user = input<any>();
  readonly loginLink = input('/auth/login');

  get avatarUrl(): string | undefined {
    const user = this.user();
    if (user?.avatar_url && (user.avatar_url.startsWith('http') || user.avatar_url.startsWith('/'))) {
      return user.avatar_url;
    }
    return undefined;
  }

  get userInitials(): string {
    const name = this.user()?.name || 'Utilisateur';
    return name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2);
  }

  menu: any;
}
