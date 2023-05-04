import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router} from '@angular/router';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ObrasService } from '../../services/obras.service';
import { Obra } from '../obras/obra.model';
import { Losa } from '../obras/obra.model';
import { Pilote } from '../obras/obra.model';


import { AuthService } from '../../services/auth.service';
import { JsonPipe } from '@angular/common';
import { ModalController } from '@ionic/angular';
import { DetailPiloteComponent } from '../../detail/detail-pilote/detail-pilote.component';

@Component({
  selector: 'app-pilotes',
  templateUrl: './pilotes.page.html',
  styleUrls: ['./pilotes.page.scss'],
})
export class PilotesPage implements OnInit {
  codLosa:any;
  margen:any;

  pilotes$:Observable<Pilote[]>;

  losa={};
   usuario={};
  obra={};
  tramo={};

  constructor(
    private route:ActivatedRoute,
    private router: Router,
    private obrasService:ObrasService,
    private http:HttpClient,
    private modalCtrl:ModalController
  ) { 
    this.usuario=JSON.parse(localStorage.getItem('user'));
    this.obra=JSON.parse(localStorage.getItem('obra'));
    this.tramo=JSON.parse(localStorage.getItem('tramo'));
    this.losa=JSON.parse(localStorage.getItem('losa'));
  }
  

  ngOnInit() {
    this.codLosa=this.route.snapshot.params['codLosa'];
    this.margen=this.route.snapshot.params['margen'];
    console.log("prueba codLosa "+this.codLosa);
    console.log("prueba margen "+this.margen);
   /* this.obrasService.getParteLosa(this.codLosa,this.parte).subscribe((data:Losa)=>{
      this.losa =data;
    
     /* localStorage.setItem('losa', JSON.stringify(this.losa));
      console.log(this.losa);
    })*/
   this.pilotes$ =this.obrasService.getPiloteLosa(this.codLosa,this.margen).pipe(
      tap(pilotes=> { 
        console.log("prueba4"+pilotes);
                  return pilotes;
          
      }))
   
  }

async openDetailPilote(pilote:Pilote){
    const modal = await this.modalCtrl.create({
      component:DetailPiloteComponent,
      componentProps: { pilote},
    });

    modal.present();

  }

  
}
  


