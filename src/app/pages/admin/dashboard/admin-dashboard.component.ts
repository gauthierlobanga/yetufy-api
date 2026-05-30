import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  template: `
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 class="text-gray-500 text-sm font-medium">Total Tenants</h3>
        <p class="text-3xl font-bold mt-2">128</p>
      </div>
      <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 class="text-gray-500 text-sm font-medium">Active Users</h3>
        <p class="text-3xl font-bold mt-2">12,450</p>
      </div>
      <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 class="text-gray-500 text-sm font-medium">Monthly Revenue</h3>
        <p class="text-3xl font-bold mt-2">$45,200</p>
      </div>
    </div>
  `
})
export class AdminDashboardComponent {}
