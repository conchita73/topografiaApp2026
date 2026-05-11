import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PilotesPageRoutingModule } from './pilotes-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';

import { PilotesPage } from './pilotes.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PilotesPageRoutingModule,
    SharedModule
  ],
  declarations: [PilotesPage]
})
export class PilotesPageModule {}
