import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage implements OnInit {
  userName = ''; // ✅ inicialización correcta

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.cargarUsuario();
  }

  /** 🔹 Cargar los datos del usuario autenticado */
  private cargarUsuario(): void {
    this.authService.user().subscribe({
      next: (user) => {
        console.log('Usuario cargado:', user);

        if (user.success) {
          this.userName = user.user.name;
        }
      },
      error: (err) => {
        console.error('Error al obtener usuario:', err);
      },
    });
  }
}

