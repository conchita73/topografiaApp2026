import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { UpdatePilotePage } from './update-pilote.page';

const routes: Routes = [
  {
    path: '',
    component: UpdatePilotePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UpdatePilotePageRoutingModule {}
