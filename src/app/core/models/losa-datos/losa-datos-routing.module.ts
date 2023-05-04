import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { LosaDatosPage } from './losa-datos.page';

const routes: Routes = [
  {
    path: '',
    component: LosaDatosPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LosaDatosPageRoutingModule {}
