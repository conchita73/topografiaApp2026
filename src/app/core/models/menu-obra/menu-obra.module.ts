import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MenuObraPageRoutingModule } from './menu-obra-routing.module';

import { MenuObraPage } from './menu-obra.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MenuObraPageRoutingModule
  ],
  declarations: [MenuObraPage]
})
export class MenuObraPageModule {}
