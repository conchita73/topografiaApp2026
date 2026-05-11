import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import {  switchMap,tap } from 'rxjs/operators';
import { ObrasService } from '@core/services/obras.service';
import { Obra, Tramo} from '@core/models';
import { AuthService } from '@core/services/auth.service';
import { Router } from '@angular/router';
import { ModalController, LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-obras',
  templateUrl: './obras.page.html',
  styleUrls: ['./obras.page.scss'],
})
export class ObrasPage implements OnInit {
   year = new Date().getFullYear();
  obras$: Observable<Obra[]>; // Lista de obras
  userName = ''; // nombre del usuario
  userId: number | null = null;
  obraSelId: number | null = null; //id de la obra seleccionada
  tramos: { [key: number]: Tramo[] } = {}; // Almacena los tramos de cada obra

  constructor(
    private obrasService: ObrasService,
    private authService: AuthService,
    private router: Router,
    private modalCtrl: ModalController,
    private loadingCtrl: LoadingController
  ) {}

  ngOnInit() {
    this.cargarUsuarioYObras();
  }

  /*cargarUsuarioYObras() {
    this.authService.user().subscribe({
      next: (user) => {
        console.log('Usuario cargado:', user);

        //  Ajustamos según el formato real que devuelva tu API
        this.userName = user.name || user.user?.name || 'Sin nombre';
        this.userId = user.id || user.user?.id || null;

        // 🔹 Cargamos todas las obras (temporalmente)
        this.obras$ = this.obrasService.getObras().pipe(
          tap((obras) => console.log('Obras cargadas:', obras))
        );
      },
      error: (err) => {
        console.error('Error al cargar usuario:', err);
      },
    });
  }*/
 cargarUsuarioYObras() {
  this.authService.user().subscribe({
    next: (user) => {
      console.log('Usuario cargado:', user);

      this.userName = user.name || user.user?.name || 'Sin nombre';
      this.userId = user.id || user.user?.id || null;

      // Cargar obras
      this.cargarObras();
    },
    error: (err) => {
      console.warn('⚠ No se pudo cargar el usuario (probable cookie o 401):', err);

      // AUN ASÍ cargamos las obras
      this.cargarObras();
    }
  });
}
 goToMenuObra(obraId: number) {
    this.router.navigate(['/menu-obra',obraId]);
  }

  closeModal() {
    this.modalCtrl.dismiss();
  }
private cargarObras() {
  this.obras$ = this.obrasService.getObras().pipe(
    tap(obras => console.log('Obras cargadas:', obras))
  );
}


    // ✅ Cuando tocas una obra, se despliegan sus tramos
/*  toggleTramos(obraId: number) {
    if (this.obraSelId === obraId) {
      this.obraSelId = null; // si está abierta, la cierra
    } else {
      this.obraSelId = obraId;

      // Carga tramos solo si no están ya cargados
      if (!this.tramos[obraId]) {
        this.obrasService.getTramos(obraId).subscribe({
          next: (tramos) => {
            this.tramos[obraId] = tramos;
            console.log('Tramos cargados:', tramos);
          },
          error: (err) => console.error('Error al cargar tramos:', err),
        });
      }
    }
  }*/
 //Al pinchar un tramo navegamos al menú del tramo

}

