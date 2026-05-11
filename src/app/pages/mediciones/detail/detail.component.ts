import { Component, Input, OnInit } from '@angular/core';
import { LoadingController, ModalController } from '@ionic/angular';
import { take } from 'rxjs/operators';
import { AddObraPage } from '@pages/add-obra/add-obra.page';
import { Obra } from '@core/models';
import { ObrasService } from '@core/services/obras.service';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.scss'],
})
export class DetailComponent implements OnInit {
  @Input() obra: Obra;

  constructor(
    private modalCtrl: ModalController,
    private loadingCtrl: LoadingController,
    private obraService: ObrasService) { }

  ngOnInit() {}

/*  closeModal(role =`edit`){
    this.modalCtrl.dismiss(this.obra, role);
  }

  async openEditModal(){
    const modal = await this.modalCtrl.create({
      component: AddObraPage,
      componentProps:{obra:this.obra},
    });

    await modal.present();

    const{data: updateObra}= await modal.onDidDismiss();

    if(updateObra) {
      this.obra = updateObra;
    }
  }

  async onDeleteObra() {
    const loading= await this.loadingCtrl.create({message: 'Borrando...'});
    loading.present();
    this.obraService
        .deleteObra(this.obra.id)
        .pipe(take(1))
        .subscribe(() => {
          loading.dismiss();
          this.closeModal(`delete`)

        });

  }*/

}
