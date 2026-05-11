import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TramosPage } from './tramos.page';

const routes: Routes = [
  {
    path: '',
    component: TramosPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TramosPageRoutingModule {}
