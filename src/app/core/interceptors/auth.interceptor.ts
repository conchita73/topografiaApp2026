import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private router: Router) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    // 🔑 Siempre enviar cookies (Sanctum SPA)
    const cloned = req.clone({
      withCredentials: true
    });

    return next.handle(cloned).pipe(
      catchError((error: HttpErrorResponse) => {

        if (error.status === 401 || error.status === 419) {
          // 🔥 Sesión inválida o caducada
          localStorage.removeItem('logged');
          localStorage.removeItem('user');

          // 🔁 Redirigir al login (sin poder volver atrás)
          this.router.navigateByUrl('/auth/login', { replaceUrl: true });
        }

        return throwError(() => error);
      })
    );
  }
}

