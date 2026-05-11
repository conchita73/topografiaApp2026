import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TramosPageRoutingModule } from './tramos-routing.module';

import { TramosPage } from './tramos.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TramosPageRoutingModule
  ],
  declarations: [TramosPage]
})
export class TramosPageModule {}
