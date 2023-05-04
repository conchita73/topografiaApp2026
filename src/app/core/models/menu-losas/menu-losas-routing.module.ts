import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MenuLosasPage } from './menu-losas.page';

const routes: Routes = [
  {
    path: '',
    component: MenuLosasPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MenuLosasPageRoutingModule {}
