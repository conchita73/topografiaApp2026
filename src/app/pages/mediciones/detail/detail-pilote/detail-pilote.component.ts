import { Component, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { Pilote } from '@core/models';
import { UpdatePilotePage } from '@pages/mediciones/update-pilote/update-pilote.page';

@Component({
  selector: 'app-detail-pilote',
  templateUrl: './detail-pilote.component.html',
  styleUrls: ['./detail-pilote.component.scss'],
})
export class DetailPiloteComponent implements OnInit {
  @Input() pilote!: Pilote; // el "!" evita error de inicialización
  pilotes: Record<string, any> = {}; // reemplaza {} por un tipo seguro

  constructor(private modalCtrl: ModalController) {
    this.pilotes = this.cargarLocal('pilotes');
  }

  ngOnInit(): void {}

  /** Cierra el modal actual */
  closeModal(): void {
    this.modalCtrl.dismiss();
  }

  /** Abre el modal de edición de pilote */
  async openEditModal(): Promise<void> {
    const modal = await this.modalCtrl.create({
      component: UpdatePilotePage,
      componentProps: { pilote: this.pilote },
    });

    await modal.present();

    const { data: actualizarPilote } = await modal.onDidDismiss();
    if (actualizarPilote) {
      this.pilote = actualizarPilote;
    }
  }

  /** 🔒 Método privado para leer localStorage de forma segura */
  private cargarLocal(key: string): Record<string, any> {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : {};
    } catch {
      return {};
    }
  }
}
