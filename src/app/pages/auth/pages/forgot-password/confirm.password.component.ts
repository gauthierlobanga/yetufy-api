import { Component } from '@angular/core';

@Component({
  selector: 'app-confirm-password',
  standalone: true,
  templateUrl:'./confirm.password.component.html'
})
export class ConfirmPasswordComponent {
  showPass = false;
  onSubmit() { }
}
