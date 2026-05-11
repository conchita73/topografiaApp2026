import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { LosasPageRoutingModule } from './losas-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';

import { LosasPage } from './losas.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LosasPageRoutingModule,
    SharedModule
  ],
  declarations: [LosasPage]
})
export class LosasPageModule {}
