import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';


import { UpdateLinealosaPage } from './update-linealosa.page';

const routes: Routes = [
  {
    path: '',
    component: UpdateLinealosaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UpdateLinealosaPageRoutingModule {}
