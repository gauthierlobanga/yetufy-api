import { Component } from '@angular/core';

@Component({
  selector: 'app-two-factor-challenge',
  standalone: true,
  templateUrl: './two.factor.challenge.component.html'
})
export class TwoFactorChallengeComponent {
  recoveryMode = false;
  onDigitInput(event: Event, index: number) { }
  toggleRecovery() { this.recoveryMode = !this.recoveryMode; }
  onSubmit() { }
}
