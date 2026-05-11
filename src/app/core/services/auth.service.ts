import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable,  catchError, of, tap } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private api = environment.apiUrl;                     // http://IP/topografia/public/api
  //private base = environment.apiUrl.replace('/api', ''); // http://IP/topografia/public
  private base = environment.baseUrl;

  constructor(private http: HttpClient) {}

  /**
   *  Obtener cookie XSRF-TOKEN del backend
   *  CSRF cookie (solo necesario antes del login)
   */
 /* getCsrfCookie(): Observable<any> {
      console.log('CSRF URL =>', `${this.base}/sanctum/csrf-cookie`);
    return this.http.get(`${this.base}/sanctum/csrf-cookie`, {
      withCredentials: true
    });
  }

  /**
   * Login usando cookies Sanctum (NO TOKENS)
   */
 /*login(email: string, password: string): Observable<any> {
  return this.http.post(
    `${this.base}/app-login`,
    { email, password },
    { withCredentials: true }
  ).pipe(
    tap((res: any) => {
      localStorage.setItem('logged', 'true');
      if (res.user) {
        localStorage.setItem('user', JSON.stringify(res.user));
      }
    })
  );
}*/
 login(email: string, password: string): Observable<any> {
  return this.http.post(`${this.api}/login`, {
    email,
    password
  }).pipe(
    tap((res: any) => {
      localStorage.setItem('logged', 'true');

      if (res.user) {
        localStorage.setItem('user', JSON.stringify(res.user));
      }

      if (res.token) {
        localStorage.setItem('token', res.token);
      }
    })
  );
}

  /**
   * Obtener usuario autenticado
   */
 /* user(): Observable<any> {
    return this.http.get(`${this.api}/user`, { // /api/user sí es correcto
      withCredentials: true
    });
  }*/
   user(): Observable<any> {
    const token = localStorage.getItem('token');

    let headers = new HttpHeaders();
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    return this.http.get(`${this.api}/user`, { headers });
  }

  /**
   * Logout vía Sanctum (web.php)
   */
/* logout(): Observable<any> {
  return this.http.post(`${this.base}/app-logout`, {}, {
    withCredentials: true
  }).pipe(
    catchError(() => of(null)), // aunque falle servidor, seguimos
    tap(() => {
      localStorage.removeItem('logged');
      localStorage.removeItem('user');
      // o localStorage.clear() si no guardas nada más
    })
  );
}*/
 logout(): Observable<any> {
    const token = localStorage.getItem('token');

    let headers = new HttpHeaders();
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    return this.http.post(`${this.api}/logout`, {}, { headers }).pipe(
      catchError(() => of(null)),
      tap(() => {
        localStorage.removeItem('logged');
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      })
    );
  }

  // helper
  isLogged(): boolean {
    return localStorage.getItem('logged') === 'true';
  }
}

