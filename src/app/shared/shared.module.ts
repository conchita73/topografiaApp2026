import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';

import { TopBarComponent } from './components/top-bar/top-bar.component';
import { AppHeaderComponent } from './components/app-header/app-header.component';
import { AppFooterComponent } from './components/app-footer/app-footer.component';


@NgModule({
  declarations: [
     AppFooterComponent,
     AppHeaderComponent,
    TopBarComponent
  ],
  imports: [
    CommonModule,
    IonicModule,
    RouterModule,
  ],
  exports: [
     AppFooterComponent,
    TopBarComponent,
    AppHeaderComponent,
    RouterModule
  ]
})
export class SharedModule {}
