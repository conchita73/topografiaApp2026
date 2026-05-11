import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ObrasService } from '@core/services/obras.service';
import { Linealosa,Tramo } from '@core/models';
import { ToastController, LoadingController } from '@ionic/angular';
import { NetworkService } from '@core/services/network.service';
import { StorageService } from '@core/services/storage.service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-update-linealosa',
  templateUrl: './update-linealosa.page.html',
  styleUrls: ['./update-linealosa.page.scss'],
})
export class UpdateLinealosaPage implements OnInit {

  lineaId!: number;
  linealosa!: Linealosa;
    // para app-header
  userName = '';
  obraId?: number;
   title = '';
  tramos: Tramo[] = [];
  backHref = '/obras';
  losaCod='';


  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private obrasService: ObrasService,
    private toastCtrl: ToastController,
    private loadingCtrl: LoadingController,
    private networkService: NetworkService,
    private storageService: StorageService,
      private location: Location,
  ) {}

  ngOnInit() {
    this.lineaId = Number(this.route.snapshot.paramMap.get('linealosaId'));
       this.userName = this.getUserNameFromLocalStorage();
    this.tramos = this.obrasService.getTramosActuales?.() ?? []; // si usas método
    // o si lo tienes como propiedad: this.tramos = this.obrasService.tramosActuales ?? [];

    const obra = this.obrasService.obraActual;
    this.obraId = obra?.id;
    this.title = obra.nombre;

    console.log('🧱 Línea de losa ID:', this.lineaId);
    this.cargarLinea();
  }

  async cargarLinea() {
    const loading = await this.loadingCtrl.create({ message: 'Cargando datos...' });
    await loading.present();

    this.obrasService.getLineaLosa(this.lineaId).subscribe({
      next: (data: Linealosa) => {
        console.log('Línea cruda del backend:', data);
        this.linealosa = data;
        loading.dismiss();
      },
      error: (err) => {
        console.error('❌ Error al cargar línea:', err);
        loading.dismiss();
      },
    });
  }

  async guardarCambios() {
    const loading = await this.loadingCtrl.create({ message: 'Guardando cambios...' });
    await loading.present();

    // 🔥 Solo enviamos los campos modificables en obra
    const datosActualizados: any= {};
      datosActualizados.ai_cc = this.linealosa.ai_cc;
      datosActualizados.pm1_cc= this.linealosa.pm1_cc;
      datosActualizados.eje_cc= this.linealosa.eje_cc;
      datosActualizados.pm2_cc= this.linealosa.pm2_cc;
      datosActualizados.ad_cc= this.linealosa.ad_cc;

    // ===========================
    // 🔵 1. Hay conexión
    // ===========================
    if (this.networkService.isOnlineSync()) {
      this.obrasService.updateLineaLosa(this.lineaId, datosActualizados).subscribe({
        next: async () => {
          await loading.dismiss();
          const toastOK = await this.toastCtrl.create({
            message: '✅ Datos actualizados correctamente',
            duration: 2000,
            color: 'gold',
          });
          await toastOK.present();

          this.router.navigate(['/losa-datos', this.linealosa.losa_id]);
        },
        error: async (err) => {
          await loading.dismiss();
          console.error(err);
          const toastError = await this.toastCtrl.create({
            message: '❌ Error al guardar cambios',
            duration: 2000,
            color: 'danger',
          });
          await toastError.present();
        },
      });

      return;
    }

    // ===========================
    // 🔴 2. SIN conexión → Guardar en cola
    // ===========================
    const queueItem = {
      type: 'linealosa-update',
      id: this.lineaId,
      data: datosActualizados
    };

    await this.storageService.addToQueue(queueItem);

    await loading.dismiss();

    const toast = await this.toastCtrl.create({
      message: '📡 Sin conexión. Cambios guardados offline.',
      duration: 2500,
      color: 'warning',
    });
    await toast.present();

    this.router.navigate(['/losa-datos', this.linealosa.losa_id]);
  }

    goBack(): void {
  this.location.back();
}
    private getUserNameFromLocalStorage(): string {
    const userStr = localStorage.getItem('user');
    if (!userStr){ return 'Usuario';}

    try {
      const u = JSON.parse(userStr);
      return u?.user?.name ?? u?.name ?? 'Usuario';
    } catch {
      return 'Usuario';
    }
  }



}
