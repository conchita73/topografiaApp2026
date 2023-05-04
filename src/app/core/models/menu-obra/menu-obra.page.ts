import { HttpClient } from '@angular/common/http';
import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router} from '@angular/router';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ObrasService } from '../../services/obras.service';
import { Obra } from '../obras/obra.model';
import { AuthService } from '../../services/auth.service';
import { JsonPipe } from '@angular/common';

import { IonContent } from '@ionic/angular';

@Component({
  selector: 'app-menu-obra',
  templateUrl: './menu-obra.page.html',
  styleUrls: ['./menu-obra.page.scss'],
})
export class MenuObraPage implements OnInit {
  id: any;
  nombre:string;
  obra: Obra;
  //prueba= JSON.parse(localStorage.getItem('user'));
  
  @ViewChild(IonContent) content: IonContent;

 
  
  //obras$: Observable<Obra[]>;
  
  //obra: Observable<Obra>;
  
  tramos$: Observable<Obra>;
  user_name:string="";
  userId:number;
  obra2: any;
  usuario={};
  showSubMenu = false;
  showSubMenu2 = false;
  
  constructor(
    private route:ActivatedRoute,
    private router: Router,
    private obrasService:ObrasService,
    private http:HttpClient,
    private authService: AuthService
    
  ) { 
   /* this.obra2 = this.activatedRoute.snapshot.data['obra'];
   /* console.log(this.obra2)*/
   this.usuario=JSON.parse(localStorage.getItem('user'));
   
   
     }

  ngOnInit() {
    
   
      this.authService.user().subscribe(user =>{
        console.log(user);
        if(user.success){
          this.user_name = user.user.name;
          this.userId =user.user.id;
          
        };
        this.id=this.route.snapshot.params['obra_id'];
        console.log("prueba"+this.id);
        this.obrasService.getObra(this.id).subscribe((data:Obra)=>{
          this.obra =data;
          this.nombre = data.nombre;
          localStorage.setItem('obra', JSON.stringify(this.obra));
          console.log(this.obra);
        })
        this.tramos$ =this.obrasService.tramoObra(this.id).pipe(
          tap(tramos=> { 
            console.log("prueba2"+tramos);
              return tramos;
              
          }))
        })
        
        
       
      /* this.route.paramMap.subscribe(paramMap=> {
        const obraId = parseInt(paramMap.get('obra_id'));
       // this.obrasService.(obraId).subscribe(data: Obra=>(this.obraPrueba = data));
       this.obrasService.getObra(obraId).subscribe(obra=>(console.log(obra)));
            /*this.obra_nombre=obra.obra.nombre*
       
       })*/
          
     
    
  
   
    


    }
   

  toggleSubMenu() {
    this.showSubMenu = !this.showSubMenu;
  }
  toggleSubMenu2() {
    this.showSubMenu2= !this.showSubMenu2;
  }
   
  
  
  
  
 
   
    
   /*this.getNombreObras();*/
    
  
  

 
  
}
