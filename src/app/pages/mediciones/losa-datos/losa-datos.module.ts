import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { LosaDatosPageRoutingModule } from './losa-datos-routing.module';

import { LosaDatosPage } from './losa-datos.page';
import { SharedModule } from 'src/app/shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LosaDatosPageRoutingModule,
     SharedModule
  ],
  declarations: [LosaDatosPage]
})
export class LosaDatosPageModule {}
