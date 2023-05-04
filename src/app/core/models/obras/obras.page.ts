import { Component, Input, OnInit , ChangeDetectorRef} from '@angular/core';
import { LoadingController, ModalController } from '@ionic/angular';
import { NavController } from '@ionic/angular';
import { Observable, Subscriber } from 'rxjs';
import { map, subscribeOn, tap } from 'rxjs/operators'
import { ObrasService } from '../../services/obras.service';
import { Obra } from './obra.model';
import { AuthService } from '../../services/auth.service';
import { AddObraPage } from 'src/app/add-obra/add-obra.page';
import { DetailComponent } from '../../detail/detail.component';
import { Router } from '@angular/router';
import { MenuObraPage } from '../menu-obra/menu-obra.page';
@Component({
  selector: 'app-obras',
  templateUrl: './obras.page.html',
  styleUrls: ['./obras.page.scss'],
})
export class ObrasPage implements OnInit {
  obras$: Observable<Obra[]>;
  @Input() obra: Obra;
  obra_id:number;
  navCtrl:any;
  user_name:string="";
  userId:number;
  user2:any={};

  constructor(private obrasService: ObrasService,
    private loadinCtrl: LoadingController,
    private modalCtrl:ModalController,
    private router:Router,
    private authService: AuthService
    
    ) { }

  async ngOnInit() {
        
       /* const loading = await this.loadinCtrl.create({message: 'Loading...'});
        loading.present();*/
    // let userId
      this.cargarUsuario();
  }

    cargarUsuario(){
     
     
          this.authService.user().subscribe(user =>{
            console.log(user);
            //localStorage.setItem('user', JSON.stringify(user));

           if(user.success){
              this.user_name = user.user.name;
              this.userId =user.user.id;
              localStorage.setItem('user', JSON.stringify(user));

              
            }
           
           
           this.obras$ =this.obrasService.getUserObras(this.userId).pipe(
              tap(obras=> { 
                  return obras;
              })
              );
          }) 
         
          
         
        }

   
  closeModal(){
   
    this.modalCtrl.dismiss();
  }  
  
  async openDetailModal(obra:Obra){
    const modal = await this.modalCtrl.create({
      component: DetailComponent,
      componentProps:{obra},
    });
    modal.present();
  }

  goToMenuObra(obra_id){
    
    this.router.navigate(['/menu-obra',this.obra_id])
  }

  /*irPagina(){
    this.obrasService.sendShowObra(this.obra);
    this.router.navigate(['/menu-obra'])
  }
*/
  
  

 async openEditModal(){
  const modal = await  this.modalCtrl.create({
    component: AddObraPage,
    componentProps: { obra:this.obra },
  });
  await modal.present();

  const { data :updateObra, role }= await modal.onDidDismiss();
  if (updateObra && role ==='edit'){
    this.obras$ = this.obras$.pipe(
      map(obras => {
        obras.forEach(ob => { 
          if (ob.id ===updateObra.id) {
            ob = updateObra;
          }return ob;

        });
        return obras;
      })
    );

  }

  if (role ==='delete'){
    this.obras$ = this.obras$.pipe(
      map(obras => {
        obras.filter((ob) => ob.id !== updateObra.id);
        return obras;
      })
    );

  }
  }
      }
   



