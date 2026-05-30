import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService, RegisterPayload } from '../../../../services/api.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl:'./register.component.html'
})
export class RegisterComponent {
  showPass = false;
  loading = false;
  errorMessage = '';
  form: RegisterPayload = {
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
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

    this.api.register(this.form).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigateByUrl('/devenir-vendeur/plans');
      },
      error: (error) => {
        this.loading = false;
        const errors = error?.error?.errors;
        this.errorMessage = error?.error?.message
          ?? errors?.email?.[0]
          ?? errors?.password?.[0]
          ?? 'Inscription impossible. Vérifiez les informations saisies.';
      },
    });
  }
}
