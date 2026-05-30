// header-actions.component.ts
import { Component, Input, inject } from '@angular/core';
import { NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HlmButton } from '@spartan-ng/helm/button';

@Component({
  selector: 'app-header-actions',
  standalone: true,
  imports: [],
  templateUrl:'./header-actions.component.html'
})
export class HeaderActionsComponent { }
