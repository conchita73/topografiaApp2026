import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PaisajesPageRoutingModule } from './paisajes-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';

import { PaisajesPage } from './paisajes.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PaisajesPageRoutingModule,
    SharedModule
  ],
  declarations: [PaisajesPage]
})
export class PaisajesPageModule {}
