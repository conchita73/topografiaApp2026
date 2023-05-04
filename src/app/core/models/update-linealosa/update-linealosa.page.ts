import { Component,Input,OnInit,ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute,Router } from '@angular/router';
import { LoadingController, ModalController, NavController } from '@ionic/angular';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';
import { ObrasService } from '../../services/obras.service';
import { Linealosa } from '../obras/obra.model';
//import { SignaturePad } from 'ngx-signaturepad/signature-pad';
//import { SignaturePad } from 'ngx-signaturepad/signature-pad';





@Component({
  selector: 'app-update-linealosa',
  templateUrl: './update-linealosa.page.html',
  styleUrls: ['./update-linealosa.page.scss'],
})
export class UpdateLinealosaPage implements OnInit {
 
  @Input() linealosa:Linealosa;
  form:FormGroup;
  //linealosa: Linealosa;
  losa={};
   usuario={};
  obra={};
  tramo={};
  signatureImage: string;
  signaturePadOptions: Object = {
    minWidth: 2,
    canvasWidth: 300,
    canvasHeight: 200,}
  constructor(
    private route: ActivatedRoute,
    private router:Router,
    //private formBuilder:FormBuilder,
    private navCtrl:NavController,    
    private obraService: ObrasService,
    private modalCtrl : ModalController,
    private loadingCtrl: LoadingController,
   
   
  ) {
    this.usuario=JSON.parse(localStorage.getItem('user'));
    this.obra=JSON.parse(localStorage.getItem('obra'));
    this.tramo=JSON.parse(localStorage.getItem('tramo'));
    this.losa=JSON.parse(localStorage.getItem('losa'));
    
   
  
  }
   
  ngOnInit(){   
    this.form = new FormGroup({
      ai_cc:new FormControl(null),
      pm1_cc:new FormControl(null),
      eje_cc:new FormControl(null),
      pm2_cc:new FormControl(null),
      ad_cc:new FormControl(null),
      firma: new FormControl(null),
    });
  
    this.setFormValues();
   
  
  }














  setFormValues(){
    this.form.setValue({
      ai_cc:  this.linealosa.ai_cc,
      pm1_cc: this.linealosa.pm1_cc,
      eje_cc: this.linealosa.eje_cc,
      pm2_cc: this.linealosa.pm2_cc,
      ad_cc: this.linealosa.ad_cc,
      firma: null,
    });
    this.form.updateValueAndValidity();
  }
  closeModal(data=null){
    this.modalCtrl.dismiss(data);

  }
  

  
   async actualizarLinealosa(){
    const loading = await this.loadingCtrl.create({ message: 'Loading...'});
    loading.present();
    let response:Observable<Linealosa>;
    

    response = this.obraService.actualizarLinealosa(
      this.linealosa.id, 
      this.form.value);
      console.log(this.linealosa.id);
      console.log(this.form.value)

    response.pipe(take(1)).subscribe((linealosa)=>{
      this.form.reset();
      loading.dismiss();
      location.reload(); 

      this.closeModal(this.linealosa)
    })
      
    
    
  
   }
  
  }
