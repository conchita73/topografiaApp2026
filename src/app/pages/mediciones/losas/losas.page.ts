
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ObrasService } from '@core/services/obras.service';
//import { TramosService } from 'src/app/core/services/tramos.service';
import { Losa, Obra, Tramo } from '@core/models';

@Component({
  selector: 'app-losas',
  templateUrl: './losas.page.html',
  styleUrls: ['./losas.page.scss'],
})
export class LosasPage implements OnInit {
  losas$!: Observable<Losa[]>;
  tramos$!: Observable<Tramo[]>;   // ✅ listado observable
  tramoId!: number;
  obraId!: number;
   userName = '';

  // 🔹 Añadimos las propiedades faltantes
  usuario: any = {};
  obra!: Obra;
  tramo!: Tramo;
  tramos: Tramo[]=[];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private obrasService: ObrasService,
    //private tramosService: TramosService,
  ) {}

  ngOnInit() {
    // 🔹 Recuperar parámetros de la URL
    this.tramoId = Number(this.route.snapshot.paramMap.get('tramoId'));
    this.obraId = Number(this.route.snapshot.queryParamMap.get('obraId'));
    this.tramos = this.obrasService.getTramosActuales();


    console.log('📍 Tramo ID:', this.tramoId);
    console.log('📍 Obra ID:', this.obraId);

    // 🔹 Recuperar usuario desde localStorage
    this.usuario = JSON.parse(localStorage.getItem('user') || '{}');

    // 🔹 Cargar datos de la obra
    if (this.obraId) {
      this.obrasService.getObra(this.obraId).subscribe({
        next: (data) => {
          this.obra = data;
          console.log('✅ Obra cargada:', this.obra);
        },
        error: (err) => console.error('❌ Error al cargar obra:', err),
      });
    }

    // 🔹 Cargar datos del tramo y sus losas
    if (this.tramoId) {
      this.obrasService.getTramo(this.tramoId).subscribe({
        next: (data) => {
          this.tramo = data;
          console.log('✅ Tramo cargado:', this.tramo);
        },
        error: (err) => console.error('❌ Error al cargar tramo:', err),
      });

      this.cargarLosas();
    }
  }

  // 🔹 Cargar losas del tramo seleccionado
  cargarLosas() {
    this.losas$ = this.obrasService.getLosas(this.tramoId).pipe(
      tap((losas) => console.log('🧱 Losas cargadas:', losas))
    );
  }

  verDatosLosa(losaId: number) {
  this.router.navigate(['/losa-datos', losaId]);
}

}
