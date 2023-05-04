import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute,Router } from '@angular/router';
import { LoadingController, ModalController, NavController } from '@ionic/angular';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';
import { ObrasService } from '../../services/obras.service';
import { Pilote } from '../obras/obra.model';

@Component({
  selector: 'app-update-pilote',
  templateUrl: './update-pilote.page.html',
  styleUrls: ['./update-pilote.page.scss'],
})
export class UpdatePilotePage implements OnInit {
  
  @Input() pilote:Pilote;
  form:FormGroup;
  //linealosa: Linealosa;
  losa={};
   usuario={};
  obra={};
  tramo={};
  constructor(
    private route: ActivatedRoute,
    private router:Router,
    //private formBuilder:FormBuilder,
    private navCtrl:NavController,    
    private obraService: ObrasService,
    private modalCtrl : ModalController,
    private loadingCtrl: LoadingController
   
  ) {
    this.usuario=JSON.parse(localStorage.getItem('user'));
    this.obra=JSON.parse(localStorage.getItem('obra'));
    this.tramo=JSON.parse(localStorage.getItem('tramo'));
    this.losa=JSON.parse(localStorage.getItem('losa'));
    
   
  
  }

  
  
    ngOnInit(){   
      this.form = new FormGroup({
        xterreno:new FormControl(null),
        yterreno:new FormControl(null),
        coronacion:new FormControl(null),
        fundacion:new FormControl(null),
        observaciones:new FormControl(null),
       
      });
      this.setFormValues();
    
    }
  
    setFormValues(){
      this.form.setValue({
        xterreno:  this.pilote.xterreno,
        yterreno: this.pilote.yterreno,
        coronacion: this.pilote.coronacion,
        fundacion: this.pilote.fundacion,
        observaciones:this.pilote.observaciones,
        
      });
      this.form.updateValueAndValidity();
    }
    closeModal(data=null){
      this.modalCtrl.dismiss(data);
  
    }
    
     async actualizarPilote(){
      const loading = await this.loadingCtrl.create({ message: 'Loading...'});
      loading.present();
      let response:Observable<Pilote>;
      
  
      response = this.obraService.actualizarPilote(
        this.pilote.id, 
        this.form.value);
        console.log(this.pilote.id);
        console.log(this.form.value)
  
      response.pipe(take(1)).subscribe((pilote)=>{
        this.form.reset();
        loading.dismiss();
        location.reload(); 
  
        this.closeModal(this.pilote)
      })
        
      
      
    
     }
    
    }
  



