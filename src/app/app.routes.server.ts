import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'shop/**',
    renderMode: RenderMode.Server
  },
  {
    path: 'vendor/**',
    renderMode: RenderMode.Server
  },
  {
    path: 'devenir-vendeur/**',
    renderMode: RenderMode.Server
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
