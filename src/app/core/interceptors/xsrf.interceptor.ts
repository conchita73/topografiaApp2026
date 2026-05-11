import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { CookieService } from 'ngx-cookie-service';
import { environment } from 'src/environments/environment';

@Injectable()
export class XsrfInterceptor implements HttpInterceptor {

  constructor(private cookies: CookieService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    const backendBase = environment.apiUrl.replace('/api', ''); // http://192.168.1.138/topografia/public
    const isBackendRequest = req.url.startsWith(backendBase);

    if (!isBackendRequest) {
      return next.handle(req);
    }

    const xsrf = this.cookies.get('XSRF-TOKEN'); // <-- clave
// eslint-disable-next-line @typescript-eslint/naming-convention
    const headers: any = {
      // eslint-disable-next-line @typescript-eslint/naming-convention
  Accept: 'application/json',
  // eslint-disable-next-line @typescript-eslint/naming-convention
  'X-Requested-With': 'XMLHttpRequest',
};

    if (xsrf) {
      headers['X-XSRF-TOKEN'] = decodeURIComponent(xsrf);
    }

    // IMPORTANTÍSIMO: mantener cookies en el request
    const cloned = req.clone({
      withCredentials: true,
      setHeaders: headers
    });

    return next.handle(cloned);
  }
}

