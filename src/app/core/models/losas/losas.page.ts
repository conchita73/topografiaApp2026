
import { HttpClient } from '@angular/common/http';
import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router} from '@angular/router';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ObrasService } from '../../services/obras.service';
import { Obra } from '../obras/obra.model';
import { Losa } from '../obras/obra.model';
import { AuthService } from '../../services/auth.service';
import { JsonPipe } from '@angular/common';




@Component({
  selector: 'app-losas',
  templateUrl: './losas.page.html',
  styleUrls: ['./losas.page.scss'],
})
export class LosasPage implements OnInit {
  losas$:Observable<Losa>;
  id:any;
  tramo_id:number;
   usuario={};
  obra={};
  tramo={};

  constructor( 
    private route:ActivatedRoute,
    private router: Router,
    private obrasService:ObrasService,
    private http:HttpClient,
    
   ) { 
    this.usuario=JSON.parse(localStorage.getItem('user'));
    this.obra=JSON.parse(localStorage.getItem('obra'));
    this.tramo=JSON.parse(localStorage.getItem('tramo'));
   }

  ngOnInit() {
    this.tramo_id=this.route.snapshot.params['tramo_id'];
    console.log("prueba4"+this.tramo_id);

    
    /*this.tramo_id= this.tramo.id;*/
   this.losas$ =this.obrasService.losaObra(this.tramo_id).pipe(
      tap(losas=> { 
        console.log("prueba2"+losas);
        
         return losas;
          
      }))
   
  }

}
