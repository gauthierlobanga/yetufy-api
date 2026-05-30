import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export const apiInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> => {
  const isApiRequest = req.url.startsWith(environment.apiUrl) || req.url.startsWith(environment.tenantApiUrl);

  if (!isApiRequest) {
    return next(req);
  }

  let apiReq = req.clone({ withCredentials: true });
  const storage = typeof localStorage !== 'undefined' ? localStorage : null;
  const token = storage?.getItem('auth_token');

  if (token) {
    apiReq = apiReq.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
      }
    });
  } else {
    apiReq = apiReq.clone({
      setHeaders: {
        Accept: 'application/json',
      }
    });
  }

  const tenantSlug = storage?.getItem('tenant_slug');
  if (tenantSlug) {
    apiReq = apiReq.clone({
      setHeaders: {
        'X-Tenant': tenantSlug
      }
    });
  }

  return next(apiReq);
};
