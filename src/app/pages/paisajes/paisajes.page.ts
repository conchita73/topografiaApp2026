import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ObrasService } from '@core/services/obras.service';
import { Obra, Paisaje, Tramo } from '@core/models';
import { Location } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { FileOpener } from '@capawesome-team/capacitor-file-opener';
import { ToastController, LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-paisajes',
  templateUrl: './paisajes.page.html',
  styleUrls: ['./paisajes.page.scss'],
})
export class PaisajesPage implements OnInit {
  obraId!: number;

  obra: Obra | null = null;
  tramos: Tramo[] = [];

  paisajes: Paisaje[] = [];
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


  cargarPaisajes() {
    this.cargando = true;

    this.obrasService.getPaisajesByObra(this.obraId).subscribe({
      next: (data) => {
        this.paisajes = data || [];
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error cargando paisajes:', err);
        this.paisajes = [];
        this.cargando = false;
      }
    });
  }

 async verArchivo(p: Paisaje) {
  const headers = this.getAuthHeaders();

  this.http.get(`${environment.apiUrl}/paisajes/${p.uuid}/verarchivo`, {
    headers,
    responseType: 'blob'
  }).subscribe({
    next: async (blob) => {
      try {
        const base64 = await this.blobToBase64(blob);
        const fileName = `${p.nombre || 'paisaje'}.pdf`;

        const saved = await Filesystem.writeFile({
          path: fileName,
          data: base64,
          directory: Directory.Cache
        });

        await FileOpener.openFile({
          path: saved.uri,
          mimeType: 'application/pdf'
        });
      } catch (err) {
        console.error('Error al abrir archivo', err);
      }
    },
    error: (err) => {
      console.error('Error al obtener archivo', err);
    }
  });
}

 async descargarArchivo(p: Paisaje) {
  const headers = this.getAuthHeaders();

  this.http.get(`${environment.apiUrl}/paisajes/${p.uuid}/download`, {
    headers,
    responseType: 'blob'
  }).subscribe({
    next: async (blob) => {
      try {
        const base64 = await this.blobToBase64(blob);
        const fileName = `${p.nombre || 'paisaje'}.pdf`;

        const saved = await Filesystem.writeFile({
          path: fileName,
          data: base64,
          directory: Directory.Documents
        });

        console.log('Archivo guardado en:', saved.uri);
      } catch (err) {
        console.error('Error al descargar archivo', err);
      }
    },
    error: (err) => {
      console.error('Error al descargar archivo', err);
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

      console.log('[Paisajes] param:', id, ' -> obraId:', this.obraId);

      if (!this.obraId || Number.isNaN(this.obraId)) {
        console.error('[Paisajes] obraId inválido. Revisa la ruta.');
        this.cargando = false;
        return;
      }

      this.cargarObra();

      this.tramos = this.obrasService.getTramosActuales();
      if (!this.tramos.length) {
        this.cargarTramos();
      }

      this.cargarPaisajes();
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
  private async mostrarToast(message: string, color: 'success' | 'danger' | 'warning' = 'success') {
  const toast = await this.toastController.create({
    message,
    duration: 2000,
    position: 'bottom',
    color
  });
  await toast.present();
}

private async mostrarLoading(message = 'Descargando archivo...') {
  const loading = await this.loadingController.create({
    message
  });
  await loading.present();
  return loading;
}
}
