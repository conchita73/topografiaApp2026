import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MenuLosasPageRoutingModule } from './menu-losas-routing.module';

import { MenuLosasPage } from './menu-losas.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MenuLosasPageRoutingModule
  ],
  declarations: [MenuLosasPage]
})
export class MenuLosasPageModule {}
