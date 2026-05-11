import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { LosasPage } from './losas.page';

const routes: Routes = [
  {
    path: '',
    component: LosasPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LosasPageRoutingModule {}
