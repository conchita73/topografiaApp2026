import { Component, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { LoadingController, ModalController } from '@ionic/angular';
import { take } from 'rxjs/operators';
import { Obra } from '../core/models/obras/obra.model';
import { ObrasService } from '../core/services/obras.service';

@Component({
  selector: 'app-add-obra',
  templateUrl: './add-obra.page.html',
  styleUrls: ['./add-obra.page.scss'],
})
export class AddObraPage implements OnInit {
  @Input() obra: Obra;
  isEditMode =false;
  form: FormGroup;

  constructor(
    private obrasService: ObrasService, 
    private loadingCtrl:LoadingController,
    private modalCtrl:ModalController
    ) { }

  ngOnInit() {
   this.initAddObraForm();
    console.log(this.obra);
    if(this.obra){
      console.log(this.obra);
      this.isEditMode = true;
      this.setFormValues();
      console.log(this.isEditMode);
    }
  }
initAddObraForm(){
    this.form = new FormGroup({
      nombre: new FormControl(null,[Validators.required]),
      ciudad:new FormControl(null, [Validators.required]),
      pais:new FormControl(null, [Validators.required]),
    });
  }

  closeModal(data=null){
    this.modalCtrl.dismiss(data);
  }

  setFormValues(){
    this.form.setValue({
      nombre:this.obra.nombre,
      ciudad:this.obra.ciudad,
      pais:this.obra.pais,

    });
    this.form.updateValueAndValidity();
  }

  async submitObra(){
   //console.log(this.form.value);
   const loading=await this.loadingCtrl.create({message:'Loading...'});
   loading.present();
    let response;

    if(this.isEditMode){
      response=this.obrasService.updateObra(this.obra.id,this.form.value );
    } else {
response =   this.obrasService.addObra(this.form.value);

    }

   response.pipe(take(1)).subscribe((obra)=>{
        this.form.reset();
        loading.dismiss();

        if(this.isEditMode){
          this.closeModal(obra);
        }
       });
  }

}
