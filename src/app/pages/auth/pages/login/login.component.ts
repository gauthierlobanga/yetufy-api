import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService, AuthCredentials } from '../../../../services/api.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl:'./login.component.html'
})
export class LoginComponent {
  showPassword = false;
  loading = false;
  errorMessage = '';
  credentials: AuthCredentials = {
    email: '',
    password: '',
  };

  constructor(
    private readonly api: ApiService,
    private readonly router: Router,
  ) {}

  onSubmit() {
    if (this.loading) {
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.api.login(this.credentials).subscribe({
      next: (response) => {
        this.loading = false;
        const tenant = this.api.firstTenant(response?.user);
        this.router.navigateByUrl(tenant?.slug ? '/vendor/dashboard' : '/');
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error?.error?.message
          ?? error?.error?.errors?.email?.[0]
          ?? 'Connexion impossible. Vérifiez vos identifiants.';
      },
    });
  }
}
