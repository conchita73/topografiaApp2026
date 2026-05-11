import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PlanosPageRoutingModule } from './planos-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';

import { PlanosPage } from './planos.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PlanosPageRoutingModule,
    SharedModule
  ],
  declarations: [PlanosPage]
})
export class PlanosPageModule {}
