import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MenuObraPage } from './menu-obra.page';

const routes: Routes = [
  {
    path: '',
    component: MenuObraPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MenuObraPageRoutingModule {}
