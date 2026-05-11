import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-top-bar',
  templateUrl: './top-bar.component.html',
  styleUrls: ['./top-bar.component.scss'],
})
export class TopBarComponent {
  @Input() title = '';
  @Input() showMenuButton = true;

  user: any = null;

  constructor(private auth: AuthService, private router: Router) {
    const raw = localStorage.getItem('user');
    this.user = raw ? JSON.parse(raw) : null;
  }

  get initials(): string {
    const name = (this.user?.name || '').trim();
    if (!name){ return '?';}
    const parts = name.split(/\s+/);
    const first = parts[0]?.[0] ?? '';
    const second = parts.length > 1 ? parts[1]?.[0] : '';
    return (first + second).toUpperCase();
  }

  async logout() {
    // aunque falle el backend, limpiamos localStorage y salimos igual
    this.auth.logout().subscribe({
      next: () => {
        this.router.navigateByUrl('/auth/login', { replaceUrl: true });
      },
      error: () => {
        localStorage.removeItem('logged');
        localStorage.removeItem('user');
        this.router.navigateByUrl('/auth/login', { replaceUrl: true });
      }
    });
  }
}
