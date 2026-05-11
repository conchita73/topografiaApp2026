import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastController, LoadingController } from '@ionic/angular';
import { lastValueFrom } from 'rxjs';

import { ObrasService } from '@core/services/obras.service';
import { NetworkService } from '@core/services/network.service';
import { StorageService } from '@core/services/storage.service';
import { Pilote,Tramo } from '@core/models';

@Component({
  selector: 'app-update-pilote',
  templateUrl: './update-pilote.page.html',
  styleUrls: ['./update-pilote.page.scss'],
})
export class UpdatePilotePage implements OnInit {

  // ======================
  // Estado
  // ======================
  piloteId!: number;
  pilote!: Pilote;

  public cargando = true;

  // (si los sigues usando en el HTML, déjalos; si no, puedes borrarlos)
  obra: any = null;
  tramo: any = null;
  losa: any = null;
  usuario: any = null;
  estacion: any = null;
  plano: any = null;

  // para app-header
    userName = '';
    obraId?: number;
     title = '';
    tramos: Tramo[] = [];
    backHref = '/obras';


  // ======================
  // Constructor
  // ======================
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private obrasService: ObrasService,
    private networkService: NetworkService,
    private storageService: StorageService,
    private toastCtrl: ToastController,
    private loadingCtrl: LoadingController
  ) {}

  // ======================
  // Lifecycle
  // ======================
  ngOnInit(): void {
    this.piloteId = Number(this.route.snapshot.paramMap.get('id'));
    this.cargarPilote();
  }

  // ======================
  // Navegación
  // ======================
  goBack(): void {
    // vuelve al listado de pilotes del tramo si lo tenemos
    if (this.pilote?.tramo_id) {
      this.router.navigate(['/pilotes', this.pilote.tramo_id]);
      return;
    }
    // fallback
    this.router.navigate(['/obras']);
  }

  // ======================
  // Carga de datos
  // ======================
  async cargarPilote(): Promise<void> {
    const loading = await this.loadingCtrl.create({ message: 'Cargando datos...' });
    await loading.present();

    try {
      const data = await lastValueFrom(this.obrasService.getPilote(this.piloteId));

      this.pilote = data;

      // relaciones (por si tu HTML las usa)
      this.obra = data.obra || null;
      this.tramo = data.tramo || null;
      this.losa = data.losa || null;
      this.usuario = data.user || null;
      this.estacion = data.estacion || null;
      this.plano = data.plano || null;

      this.cargando = false;
    } catch (err) {
      console.error('❌ Error cargando pilote:', err);
      this.cargando = false;

      const toast = await this.toastCtrl.create({
        message: '❌ No se pudo cargar el pilote',
        duration: 2000,
        color: 'danger',
      });
      await toast.present();
    } finally {
      await loading.dismiss();
    }
  }

  // ======================
  // Guardado
  // ======================
  async guardarCambios(): Promise<void> {

    const datosActualizados = {
      xterreno: this.pilote.xterreno,
      yterreno: this.pilote.yterreno,
      coronacion: this.pilote.coronacion,
      fundacion: this.pilote.fundacion,
      observaciones: this.pilote.observaciones,
    };

    // 🔴 SIN conexión → cola offline
    if (!this.networkService.isOnlineSync()) {
      await this.storageService.addToQueue({
        type: 'pilote-update',
        id: this.piloteId,
        data: datosActualizados,
      });

      const toast = await this.toastCtrl.create({
        message: '📡 Sin conexión. Cambios guardados offline.',
        duration: 2200,
        color: 'warning',
      });
      await toast.present();

      this.goBack();
      return;
    }

    // 🔵 CON conexión → guardar en API
    const loading = await this.loadingCtrl.create({ message: 'Guardando cambios...' });
    await loading.present();

    try {
      await lastValueFrom(this.obrasService.updatePilote(this.piloteId, datosActualizados));

      const toastOK = await this.toastCtrl.create({
        message: '✅ Pilote actualizado correctamente',
        duration: 2000,
        color: 'success',
      });
      await toastOK.present();

      this.goBack();
    } catch (error) {
      console.error('❌ Error al actualizar pilote:', error);

      // guardamos también en cola por seguridad
      await this.storageService.addToQueue({
        type: 'pilote-update',
        id: this.piloteId,
        data: datosActualizados,
      });

      const toastError = await this.toastCtrl.create({
        message: '⚠ Error al actualizar. Guardado en cola offline.',
        duration: 2200,
        color: 'danger',
      });
      await toastError.present();

      this.goBack();
    } finally {
      await loading.dismiss();
    }
  }
}


