import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router} from '@angular/router';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ObrasService } from '../../services/obras.service';
import { Obra } from '../obras/obra.model';
import { Losa } from '../obras/obra.model';
import { Linealosa } from '../obras/obra.model';

import { AuthService } from '../../services/auth.service';
import { JsonPipe } from '@angular/common';
import { ModalController } from '@ionic/angular';
import { DetailComponent } from '../../detail/detail.component';
import { DetailLosaComponent } from '../../detail/detail-losa/detail-losa.component';


@Component({
  selector: 'app-losa-datos',
  templateUrl: './losa-datos.page.html',
  styleUrls: ['./losa-datos.page.scss'],
})
export class LosaDatosPage implements OnInit {
  codLosa:any;
  parte:any;

  lineaslosas$:Observable<Linealosa>;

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
    this.parte=this.route.snapshot.params['parte'];
    console.log("prueba3"+this.codLosa);
    console.log("prueba3"+this.parte);
   /* this.obrasService.getParteLosa(this.codLosa,this.parte).subscribe((data:Losa)=>{
      this.losa =data;
    
     /* localStorage.setItem('losa', JSON.stringify(this.losa));
      console.log(this.losa);
    })*/
    this.lineaslosas$ =this.obrasService.getParteLosa(this.codLosa,this.parte).pipe(
      tap(lineaslosas=> { 
        console.log("prueba3"+lineaslosas);
                  return lineaslosas;
          
      }))
   
  }

  async openDetailLosaModal(linealosa:Linealosa){
    const modal = await this.modalCtrl.create({
      component:DetailLosaComponent,
      componentProps: { linealosa},
    });

    modal.present();

  }

  }


