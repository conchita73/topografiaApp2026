import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { UpdatePilotePageRoutingModule } from './update-pilote-routing.module';

import { UpdatePilotePage } from './update-pilote.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    UpdatePilotePageRoutingModule
  ],
  declarations: [UpdatePilotePage]
})
export class UpdatePilotePageModule {}
