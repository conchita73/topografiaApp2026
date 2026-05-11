import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ObrasService } from '@core/services/obras.service';
import { Obra, Plano, Tramo } from '@core/models';
import { Location } from '@angular/common';
import { environment } from 'src/environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { FileOpener } from '@capawesome-team/capacitor-file-opener';
import { ToastController, LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-planos',
  templateUrl: './planos.page.html',
  styleUrls: ['./planos.page.scss'],
})
export class PlanosPage implements OnInit {
  obraId!: number;
  obra: Obra | null = null;
  tramos: Tramo[] = [];
  planos: Plano[] = [];
  cargando = true;
  baseUrl = environment.baseUrl;

  constructor(
    private route: ActivatedRoute,
    private obrasService: ObrasService,
    private location: Location,
    private http: HttpClient,
    private toastController: ToastController,
    private loadingController: LoadingController
  ) {}



  cargarPlanos() {
    this.cargando = true;
    this.obrasService.getPlanosByObra(this.obraId).subscribe({
      next: (data) => {
        this.planos = data || [];
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error cargando planos:', err);
        this.planos = [];
        this.cargando = false;
      }
    });
  }

  async verArchivo(p: Plano) {
    const headers = this.getAuthHeaders();
    const loading = await this.mostrarLoading('Abriendo plano...');

    this.http.get(`${environment.apiUrl}/planos/${p.uuid}/verarchivo`, {
      headers,
      responseType: 'blob'
    }).subscribe({
      next: async (blob) => {
        try {
          const base64 = await this.blobToBase64(blob);
          const fileName = `${p.nombre || 'plano'}.pdf`;

          const saved = await Filesystem.writeFile({
            path: fileName,
            data: base64,
            directory: Directory.Cache
          });

          await loading.dismiss();

          await FileOpener.openFile({
            path: saved.uri,
            mimeType: 'application/pdf'
          });
        } catch (err) {
          console.error('Error al abrir archivo', err);
          await loading.dismiss();
          await this.mostrarToast('Error al abrir el plano', 'danger');
        }
      },
      error: async (err) => {
        console.error('Error al obtener archivo', err);
        await loading.dismiss();
        await this.mostrarToast('Error al obtener el plano', 'danger');
      }
    });
  }

  async descargarArchivo(p: Plano) {
    const headers = this.getAuthHeaders();
    const loading = await this.mostrarLoading('Descargando plano...');

    this.http.get(`${environment.apiUrl}/planos/${p.uuid}/download`, {
      headers,
      responseType: 'blob'
    }).subscribe({
      next: async (blob) => {
        try {
          const base64 = await this.blobToBase64(blob);
          const fileName = `${p.nombre || 'plano'}.pdf`;

          const saved = await Filesystem.writeFile({
            path: fileName,
            data: base64,
            directory: Directory.Documents
          });

          console.log('Plano guardado en:', saved.uri);
          await loading.dismiss();
          await this.mostrarToast('Plano descargado correctamente');
        } catch (err) {
          console.error('Error al guardar archivo', err);
          await loading.dismiss();
          await this.mostrarToast('Error al guardar el plano', 'danger');
        }
      },
      error: async (err) => {
        console.error('Error al descargar archivo', err);
        await loading.dismiss();
        await this.mostrarToast('Error al descargar el plano', 'danger');
      }
    });
  }

  goBack() {
    this.location.back();
  }

  ngOnInit() {
    this.route.paramMap.subscribe(pm => {
      const id = pm.get('obraId') ?? pm.get('id');
      this.obraId = Number(id);

      console.log('[Planos] param:', id, ' -> obraId:', this.obraId);

      if (!this.obraId || Number.isNaN(this.obraId)) {
        console.error('[Planos] obraId inválido. Revisa la ruta.');
        this.cargando = false;
        return;
      }

      this.cargarObra();

      this.tramos = this.obrasService.getTramosActuales();
      if (!this.tramos.length) {
        this.cargarTramos();
      }

      this.cargarPlanos();
    });
  }
  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');

    let headers = new HttpHeaders();
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    return headers;
  }

  private blobToBase64(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const result = reader.result as string;
        const base64 = result.split(',')[1];
        resolve(base64);
      };
      reader.readAsDataURL(blob);
    });
  }

  private async mostrarToast(
    message: string,
    color: 'success' | 'danger' | 'warning' = 'success'
  ) {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      position: 'bottom',
      color
    });
    await toast.present();
  }

  private async mostrarLoading(message = 'Procesando archivo...') {
    const loading = await this.loadingController.create({ message });
    await loading.present();
    return loading;
  }

  private cargarObra() {
    const cached = this.obrasService.obraActual;

    if (cached && cached.id === this.obraId) {
      this.obra = cached;
      return;
    }

    this.obrasService.getObra(this.obraId).subscribe({
      next: (data) => {
        this.obra = data;
        this.obrasService.obraActual = data;
      },
      error: (err) => console.error('Error cargando obra:', err),
    });
  }

  private cargarTramos() {
    this.obrasService.getTramos(this.obraId).subscribe({
      next: (data) => {
        this.tramos = data || [];
        this.obrasService.setTramosActuales(this.tramos);
      },
      error: (err) => console.error('Error cargando tramos:', err),
    });
  }
}





