import { Component, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { Pilote } from '../../models/obras/obra.model';
import { UpdatePilotePage } from '../../models/update-pilote/update-pilote.page';
//import { UpdatePilote }  from '../../models/obras/update-pilote.model';


@Component({
  selector: 'app-detail-pilote',
  templateUrl: './detail-pilote.component.html',
  styleUrls: ['./detail-pilote.component.scss'],
})
export class DetailPiloteComponent implements OnInit {
  @Input() pilote:Pilote
  pilotes:{}; 

  constructor(private modalCtrl:ModalController) { 
    this.pilotes=JSON.parse(localStorage.getItem('pilotes'));
  }

  

  ngOnInit() {}

  closeModal(){
    this.modalCtrl.dismiss();
  }
 
async openEditModal(){
  const modal = await this.modalCtrl.create({
    component:UpdatePilotePage,
    componentProps: {pilote: this.pilote},

  });
  await modal.present();

  const {data: actualizarPilote} =await modal.onDidDismiss();
  if( actualizarPilote){
    this.pilote = actualizarPilote;
  }
}
}