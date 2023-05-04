import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PilotesPageRoutingModule } from './pilotes-routing.module';

import { PilotesPage } from './pilotes.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PilotesPageRoutingModule
  ],
  declarations: [PilotesPage]
})
export class PilotesPageModule {}
