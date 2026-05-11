import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ObrasService } from '@core/services/obras.service';
import { Losa, Tramo } from '@core/models';
import { Location } from '@angular/common';

@Component({
  selector: 'app-losa-datos',
  templateUrl: './losa-datos.page.html',
  styleUrls: ['./losa-datos.page.scss'],
})
export class LosaDatosPage implements OnInit {
  losaId!: number;
  losa$!: Observable<Losa>;

    // ✅ Para app-header
  obraId!: number;
  tramos: Tramo[] = [];
  userName = '';
  title = '';
  obraNombre='';

 /* usuario: any = {};
  obra: any = {};
  tramo: any = {};*/

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private obrasService: ObrasService,
    private location: Location,
  ) {
    this.obraNombre = this.obrasService.obraActual?.nombre ?? '';
  }
    // Recuperar los datos almacenados localmente
   /* this.usuario = JSON.parse(localStorage.getItem('user') || '{}');
    this.obra = JSON.parse(localStorage.getItem('obra') || '{}');
    this.tramo = JSON.parse(localStorage.getItem('tramo') || '{}');*/
      // ✅ userName desde localStorage

        ngOnInit(): void {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        const u = JSON.parse(userStr);
        this.userName = u?.user?.name ?? u?.name ?? 'Usuario';
      } catch {
        this.userName = 'Usuario';
      }
    }


   // ✅ obraId + title desde localStorage obra
    const obraStr = localStorage.getItem('obra');
    if (obraStr) {
      try {
        const obra = JSON.parse(obraStr);
        this.obraId = Number(obra?.id ?? 0);
        this.title = obra?.nombre ?? 'Obra';
      } catch {
        this.obraId = 0;
        this.title = 'Obra';
      }
    }
       // ✅ tramos desde ObrasService (memoria/localStorage)
    this.tramos = this.obrasService.getTramosActuales();

    // ✅ Losa ID de la ruta
    this.losaId = Number(this.route.snapshot.paramMap.get('losaId'));
    console.log('📍 Losa ID:', this.losaId);

    // ✅ Cargar los datos de la losa (con linealosas)
    this.losa$ = this.obrasService.getLosa(this.losaId).pipe(
      tap((losa) => console.log('🧱 Datos de losa:', losa, 'Linealosas:', losa.linealosas))
    );
  }


  editarLinea(lineaId: number): void {
    console.log('➡️ Editar línea con ID:', lineaId);
    this.router.navigate(['/update-linealosa', lineaId]);
  }

  // ✅ Para el evento del header
  irAPaisajes(): void {
    this.router.navigate(['/paisajes', this.obraId]);
  }

  scrollTo(id: string): void {
    const el = document.getElementById(id);
    if (el) {el.scrollIntoView({ behavior: 'smooth', block: 'start' });}
  }
  goBack(): void {
  this.location.back();
}



 /*ngOnInit() {
    this.losaId = Number(this.route.snapshot.paramMap.get('losaId'));
    console.log('📍 Losa ID:', this.losaId);

    // 🔹 Cargar la losa completa con sus líneas asociadas
    this.losa$ = this.obrasService.getLosa(this.losaId).pipe(
      tap((losa) => console.log('🧱 Datos de losa:', losa, 'Linealosas:', losa.linealosas)
   )
    );
  }

  // 🔹 Ir al formulario de edición de una línea (sin modal)
  /*editarLinea(lineaId: number) {
    console.log('➡️ Editar línea con ID:', lineaId);
    this.router.navigate(['/update-linealosa', lineaId]);
  }*/
}





