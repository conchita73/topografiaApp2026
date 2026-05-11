import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { IonContent } from '@ionic/angular';
import { Observable, tap } from 'rxjs';

import { ObrasService } from '@core/services/obras.service';
import { AuthService } from '@core/services/auth.service';
import { Obra,Tramo } from '@core/models';



@Component({
  selector: 'app-menu-obra',
  templateUrl: './menu-obra.page.html',
  styleUrls: ['./menu-obra.page.scss'],
})

export class MenuObraPage implements OnInit {
  @ViewChild(IonContent) content: IonContent;
  year = new Date().getFullYear();
  obraId!: number;
  //id!: number;
  nombre = '';
  obra!: Obra;
  tramos$!: Observable<Tramo[]>;
  userName = '';
  userId!: number;
  usuario: any = {};
  selectedTramoId: number | null = null;
  showSubMenu = false;
  showSubMenu2 = false;



  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private obrasService: ObrasService,
    private authService: AuthService,
    private http: HttpClient
  ) {
    const userLocal = localStorage.getItem('user');
    if (userLocal) {
      this.usuario = JSON.parse(userLocal);
    }
  }

  ngOnInit(): void {
    // Obtener usuario y datos de la obra
   /* this.authService.user().subscribe({
      next: (user) => {
        if (user?.success || user?.user) {
          this.userName = user.user?.name ?? user.name ?? 'Sin nombre';
          this.userId = user.user?.id ?? user.id ?? 0;
        }
      },
      error: (err) => console.error('Error cargando usuario:', err),
    });*/
    this.authService.user().subscribe({
  next: (user) => {
    console.log('Usuario cargado OK:', user);

    // Laravel Sanctum devuelve el usuario directamente, no dentro de "user"
    this.userName = user.name ?? 'Sin nombre';
    this.userId = user.id ?? 0;
  },
  error: (err) => {
    console.error('❌ Error cargando usuario:', err);
    this.router.navigate(['/login']); // si quieres
  }
});


      this.obraId = Number(this.route.snapshot.paramMap.get('obra_id') || this.route.snapshot.paramMap.get('obraId'));
    console.log('🟩 Obra ID detectado:', this.obraId);

    if (this.obraId) {
      this.cargarObra(this.obraId);
      this.cargarTramos(this.obraId);
    } else {
      console.warn('⚠️ No se detectó obraId en la URL');
    }
  }

   toggleSubMenu(): void {
    this.showSubMenu = !this.showSubMenu;
  }

  toggleSubMenu2(): void {
    this.showSubMenu2 = !this.showSubMenu2;
  }
  toggleTramo(tramoId: number) {
  this.selectedTramoId = this.selectedTramoId === tramoId ? null : tramoId;
}


   cargarObra(obraId: number): void {
    this.obrasService.getObra(obraId).subscribe({
      next: (data: Obra) => {
  this.obra = data;
  this.nombre = data.nombre;
  this.obrasService.obraActual = data; // ✅ además de localStorage (ya lo gestiona el setter)
  console.log('Obra cargada:', this.obra);
},
      error: (err) => console.error('Error al obtener la obra:', err)
    });
  }
cargarTramos(obraId: number): void {
  this.tramos$ = this.obrasService.tramoObra(obraId).pipe(
    tap((tramos: Tramo[]) => {
      console.log('Tramos cargados:', tramos);
      this.obrasService.setTramosActuales(tramos); // ✅ GUARDAR
    })
  );
}

    irATramo(tramoId: number) {
    this.router.navigate(['/tramo', this.obraId, tramoId]);
  }

   irA(tipo: string) {
    this.router.navigate([`/${tipo}`, this.obraId]);
  }
  irAPaisajes() {
  console.log('🔵 Navegando a paisajes de la obra', this.obraId);
  this.router.navigate(['/paisajes',this.obraId]);
}
scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) {el.scrollIntoView({ behavior: 'smooth', block: 'start' });}
}


}
