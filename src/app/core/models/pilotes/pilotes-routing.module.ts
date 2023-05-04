import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PilotesPage } from './pilotes.page';

const routes: Routes = [
  {
    path: '',
    component: PilotesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PilotesPageRoutingModule {}
