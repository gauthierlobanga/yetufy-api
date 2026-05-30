
import { Component } from '@angular/core';
import { HlmSidebarImports } from '@spartan-ng/helm/sidebar';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { HlmIcon } from '@spartan-ng/helm/icon';
import {
  lucideChartPie,
  lucideFrame,
  lucideLifeBuoy,
  lucideMap,
  lucideSend,
} from '@ng-icons/lucide';

@Component({
  selector: 'app-sidebar',
  imports: [HlmSidebarImports, NgIcon, HlmIcon],
  templateUrl: './app-sidebar.html',
  providers: [
    provideIcons({
      lucideFrame,
      lucideChartPie,
      lucideMap,
      lucideLifeBuoy,
      lucideSend,
    }),
  ],
})
export class AppSidebar {
  protected readonly _projects = [
    { name: 'Design Engineering', url: '#', icon: 'lucideFrame' },
    { name: 'Sales & Marketing', url: '#', icon: 'lucideChartPie' },
    { name: 'Travel', url: '#', icon: 'lucideMap' },
    { name: 'Support', url: '#', icon: 'lucideLifeBuoy' },
    { name: 'Feedback', url: '#', icon: 'lucideSend' },
  ];
}
