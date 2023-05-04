import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { LosasPageRoutingModule } from './losas-routing.module';

import { LosasPage } from './losas.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LosasPageRoutingModule
  ],
  declarations: [LosasPage]
})
export class LosasPageModule {}
