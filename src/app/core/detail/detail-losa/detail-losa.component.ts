import { Component, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { Linealosa } from '../../models/obras/obra.model';
import { UpdateLinealosaPage } from '../../models/update-linealosa/update-linealosa.page';

@Component({
  selector: 'app-detail-losa',
  templateUrl: './detail-losa.component.html',
  styleUrls: ['./detail-losa.component.scss'],
})
export class DetailLosaComponent implements OnInit {
  @Input() linealosa:Linealosa;
  losa={};

  constructor(private modalCtrl:ModalController) { 
    this.losa=JSON.parse(localStorage.getItem('losa'));
  }

  ngOnInit() {}

  closeModal(){
    this.modalCtrl.dismiss();
  }

  async openEditModal(){
    const modal = await this.modalCtrl.create({
      component:UpdateLinealosaPage,
      componentProps: {linealosa: this.linealosa},

    });
    await modal.present();

    const {data: actualizarLinealosa} =await modal.onDidDismiss();
    if( actualizarLinealosa){
      this.linealosa = actualizarLinealosa;
    }
  }

}
