import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './auth-split-page.component.html',   // template dans un fichier séparé
  styleUrls: ['./auth-split-page.component.css']     // fichier CSS externe
})
export class AuthLayoutComponent { }
