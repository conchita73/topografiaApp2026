import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ObrasService } from '@core/services/obras.service';
import { Servicio, Obra, Tramo } from '@core/models';
import { Location } from '@angular/common';
import { environment } from 'src/environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { FileOpener } from '@capawesome-team/capacitor-file-opener';
import { ToastController, LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-servicios',
  templateUrl: './servicios.page.html',
  styleUrls: ['./servicios.page.scss'],
})
export class ServiciosPage implements OnInit {
  obraId!: number;
  obra: Obra | null = null;
  tramos: Tramo[] = [];
  servicios: Servicio[] = [];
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

 

  cargarServicios() {
    this.cargando = true;
    this.obrasService.getServiciosByObra(this.obraId).subscribe({
      next: (data) => {
        this.servicios = data || [];
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error cargando servicios:', err);
        this.servicios = [];
        this.cargando = false;
      }
    });
  }

  async verArchivo(s: Servicio) {
    const headers = this.getAuthHeaders();
    const loading = await this.mostrarLoading('Abriendo servicio...');

    this.http.get(`${environment.apiUrl}/servicios/${s.uuid}/verarchivo`, {
      headers,
      responseType: 'blob'
    }).subscribe({
      next: async (blob) => {
        try {
          const base64 = await this.blobToBase64(blob);
          const fileName = `${s.nombre || 'servicio'}.pdf`;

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
          await this.mostrarToast('Error al abrir el archivo', 'danger');
        }
      },
      error: async (err) => {
  console.error('Error al obtener archivo', err);
  console.error('STATUS:', err?.status);
  console.error('URL:', err?.url);
  console.error('ERROR BODY:', err?.error);
  console.error('FULL JSON:', JSON.stringify(err?.error ?? {}));
  await loading.dismiss();
  await this.mostrarToast(`Error ${err?.status || ''} al obtener el archivo`, 'danger');
}
    });
  }

  async descargarArchivo(s: Servicio) {
    const headers = this.getAuthHeaders();
    const loading = await this.mostrarLoading('Descargando servicio...');

    this.http.get(`${environment.apiUrl}/servicios/${s.uuid}/download`, {
      headers,
      responseType: 'blob'
    }).subscribe({
      next: async (blob) => {
        try {
          const base64 = await this.blobToBase64(blob);
          const fileName = `${s.nombre || 'servicio'}.pdf`;

          const saved = await Filesystem.writeFile({
            path: fileName,
            data: base64,
            directory: Directory.Documents
          });

          console.log('Servicio guardado en:', saved.uri);
          await loading.dismiss();
          await this.mostrarToast('Archivo descargado correctamente');
        } catch (err) {
          console.error('Error al guardar archivo', err);
          await loading.dismiss();
          await this.mostrarToast('Error al guardar el archivo', 'danger');
        }
      },
      error: async (err) => {
        console.error('Error al descargar archivo', err);
        await loading.dismiss();
        await this.mostrarToast('Error al descargar el archivo', 'danger');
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

      console.log('[Servicios] param:', id, ' -> obraId:', this.obraId);

      if (!this.obraId || Number.isNaN(this.obraId)) {
        console.error('[Servicios] obraId inválido. Revisa la ruta.');
        this.cargando = false;
        return;
      }

      this.cargarObra();

      this.tramos = this.obrasService.getTramosActuales();
      if (!this.tramos.length) {
        this.cargarTramos();
      }

      this.cargarServicios();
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






