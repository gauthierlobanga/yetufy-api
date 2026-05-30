import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [],
  templateUrl:'./reset.password.component.html'
})
export class ResetPasswordComponent {
  readonly email = input('');
  readonly token = input('');
  showPass = false;
  onSubmit() { }
}
