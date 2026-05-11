import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { UpdateLinealosaPageRoutingModule } from './update-linealosa-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';

import { UpdateLinealosaPage } from './update-linealosa.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    UpdateLinealosaPageRoutingModule,
    SharedModule
  ],
  declarations: [UpdateLinealosaPage]
})
export class UpdateLinealosaPageModule {}
