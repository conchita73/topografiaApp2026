import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ObrasService } from '@core/services/obras.service';
import { Pilote, Tramo } from '@core/models';
/*import { ModalController } from '@ionic/angular';
import { DetailPiloteComponent } from '@pages/mediciones/detail/detail-pilote/detail-pilote.component';*/

@Component({
  selector: 'app-pilotes',
  templateUrl: './pilotes.page.html',
  styleUrls: ['./pilotes.page.scss'],
})
export class PilotesPage implements OnInit {

   title = 'PILOTES';
    userName = '';

  tramoId!: number;
  obraId!: number;
  tramos: Tramo[] = [];
  tramo: any = {};
  obra: any = {};
  usuario: any = {};

  pilotes$!: Observable<Pilote[]>;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private obrasService: ObrasService,
    //private modalCtrl: ModalController
  ) {}

  ngOnInit(): void {
    this.tramoId = Number(this.route.snapshot.paramMap.get('tramoId'));
    console.log('📌 TRAMO ID:', this.tramoId);

    // Usuario desde localstorage (igual que en header)
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        const u = JSON.parse(userStr);
        this.userName = u?.user?.name ?? u?.name ?? 'Usuario';
      } catch {
        this.userName = 'Usuario';
      }
    }

    // ✅ Tramos desde ObrasService (los guardaste en MenuObraPage)
    this.tramos = this.obrasService.getTramosActuales?.() ?? [];

    // ✅ Cargar Tramo + Obra
    this.obrasService.getTramo(this.tramoId).subscribe({
      next: (tramo) => {
        this.tramo = tramo;
        this.obra = tramo?.obra ?? {};
        this.obraId = this.obra?.id;

        // por si quieres “persistir” la obra actual
        localStorage.setItem('obra', JSON.stringify(this.obra));

        console.log('🟦 Tramo cargado:', this.tramo);
        console.log('🟧 Obra cargada:', this.obra);
      },
      error: (err) => console.error('❌ Error cargando tramo:', err)
    });

    // ✅ Cargar Pilotes
    this.pilotes$ = this.obrasService.getPilotesByTramo(this.tramoId).pipe(
      tap(p => console.log('📘 Pilotes recibidos:', p))
    );
  }



  // Abrir modal con detalles
/*  async openDetailPilote(pilote: Pilote) {
    const modal = await this.modalCtrl.create({
      component: DetailPiloteComponent,
      componentProps: { pilote },
    });

    await modal.present();
  }*/

   goBack(): void {
    // vuelve a la pantalla anterior real
    this.router.navigateByUrl(`/obras/${this.obraId}`);
    // si prefieres volver al listado de tramos/losas, dime cuál es tu ruta real
  }

  /*irAPaisajes(): void {
    if (!this.obraId) {return;}
    this.router.navigate(['/paisajes', this.obraId]);
  }*/

  scrollTo(id: string): void {
    const el = document.getElementById(id);
    if (el) {el.scrollIntoView({ behavior: 'smooth', block: 'start' });}
  }

  editarPilote(id: number): void {
    this.router.navigate(['/update-pilote', id]);
  }
}





