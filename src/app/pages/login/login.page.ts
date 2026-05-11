import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';
//import { switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  authForm!: FormGroup;

  isDark = false;
  showPassword = false;
  loading = false;
  errorMsg = '';
  year = new Date().getFullYear();

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.authForm = this.fb.group({
      email: ['', [Validators.email, Validators.required]],
      password: ['', Validators.required],
    });

    const savedTheme = localStorage.getItem('theme');
    this.isDark = savedTheme === 'dark';
    this.applyTheme();
  }

  toggleTheme() {
    this.isDark = !this.isDark;
    localStorage.setItem('theme', this.isDark ? 'dark' : 'light');
    this.applyTheme();
  }

  onSubmit() {
    if (!this.authForm.valid) {
      this.errorMsg = 'Por favor, completa todos los campos.';
      return;
    }

    const { email, password } = this.authForm.value;

    this.loading = true;
    this.errorMsg = '';

    this.authService.login(email, password).subscribe({
      next: (resp: any) => {
        console.log('LOGIN OK:', resp);
         console.log('TOKEN GUARDADO:', localStorage.getItem('token'));
        this.loading = false;
        this.router.navigate(['/obras']);
      },
      error: (err) => {
         console.error('Auth error completo:', err);
  this.loading = false;
   this.errorMsg = `Error status: ${err?.status} | url: ${err?.url} | mensaje: ${err?.message}`;
}

     /*   if (err?.status === 401) {
          this.errorMsg = 'Credenciales incorrectas.';
        } else if (err?.status === 0) {
          this.errorMsg = 'No se puede conectar con el servidor.';
        } else {
          this.errorMsg = `Error (${err?.status}): ${err?.error?.message || err?.message || 'desconocido'}`;
        }
      }*/
    });
       /* this.authService.getCsrfCookie().pipe(
      tap(() => {
        console.log('COOKIES DESPUÉS DE CSRF =>', document.cookie);
      }),
      switchMap(() => this.authService.login(email, password))
    ).subscribe({
      next: (resp: any) => {
        console.log('LOGIN OK:', resp);
        this.loading = false;
        this.router.navigate(['/obras']);
      },
      error: (err) => {
        console.error('Auth error', err);
        this.loading = false;

        if (err?.status === 419) {
          this.errorMsg = 'CSRF mismatch (419).';
        } else if (err?.status === 401) {
          this.errorMsg = 'Credenciales incorrectas.';
        } else if (err?.status === 0) {
          this.errorMsg = 'No se puede conectar con el servidor.';
        } else {
          this.errorMsg = `Error (${err?.status}): ${err?.error?.message || err?.message || 'desconocido'}`;
        }
      }
    });*/
  }

  private applyTheme() {
    document.documentElement.classList.toggle('dark', this.isDark);
  }
}

