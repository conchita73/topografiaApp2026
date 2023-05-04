import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { MenuObraService } from './core/services/menu-obra.service';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule),
    canActivate:[AuthGuard]
  },
  {
    path: "auth",
    loadChildren: () => import('./public/public.module').then( m => m.PublicModule)

  },
  {
    path: '',
    redirectTo: 'auth',
    pathMatch: 'full'
  },
  {
    path: 'obras',
    children:[
      {
        path:"",
    loadChildren: () => import('./core/models/obras/obras.module').then( m => m.ObrasPageModule)
      },
      {
        path:":obra_id",
        loadChildren: () => import('./core/models/menu-obra/menu-obra.module').then( m => m.MenuObraPageModule)
      },
     {
        path:":obra_id:tramo_id",
        loadChildren: () => import('./core/models/tramos/tramos.module').then (m =>m.TramosPageModule)
      },
      {
        path: 'tramo/:tramo_id',
        loadChildren: () => import('./core/models/tramos/tramos.module').then( m => m.TramosPageModule)
      },
    ]
  
  },
  {
    path: 'tramo',
    children:[
      {
        path:"",
    loadChildren: () => import('./core/models/tramos/tramos.module').then( m => m.TramosPageModule)
      },
      {
        path:":tramo_id",
        loadChildren: () => import('./core/models/tramos/tramos.module').then( m => m.TramosPageModule)
      }
    ]
  },    
  {
    path: 'add-obra',
    loadChildren: () => import('./add-obra/add-obra.module').then( m => m.AddObraPageModule)
  },
  {
    path: 'tramo/:tramo_id',
    loadChildren: () => import('./core/models/tramos/tramos.module').then( m => m.TramosPageModule)
  },
   
 /* {
    path: 'menu-obra/:id',
    loadChildren: () => import('./core/models/menu-obra/menu-obra.module').then( m => m.MenuObraPageModule)
  },
  {
    path: 'tramo/:tramo_id',
    loadChildren: () => import('./core/models/tramos/tramos.module').then( m => m.TramosPageModule)
  },*/
  
  {
    path: 'losas/:tramo_id',
    loadChildren: () => import('./core/models/losas/losas.module').then( m => m.LosasPageModule)
  },
  {
    path: 'menu-losas/:codLosa',
    loadChildren: () => import('./core/models/menu-losas/menu-losas.module').then( m => m.MenuLosasPageModule)
  },
  {
    path: 'losa-datos/:codLosa/:parte',
    loadChildren: () => import('./core/models/losa-datos/losa-datos.module').then( m => m.LosaDatosPageModule)
  },
  {
    path: 'update-linealosa/:linealosaId',
    loadChildren: () => import('./core/models/update-linealosa/update-linealosa.module').then( m => m.UpdateLinealosaPageModule)
  },
  {
    path: 'pilotes/:codLosa/:margen',
    loadChildren: () => import('./core/models/pilotes/pilotes.module').then( m => m.PilotesPageModule)
  },
  {
    path: 'update-pilote/:piloteId',
    loadChildren: () => import('./core/models/update-pilote/update-pilote.module').then( m => m.UpdatePilotePageModule)
  },
  {
    path: 'planos',
    loadChildren: () => import('./core/models/planos/planos.module').then( m => m.PlanosPageModule)
  },
  {
    path: 'planos/:obra_id',
    loadChildren: () => import('./core/models/planos/planos.module').then( m => m.PlanosPageModule)
  },
  
  /*{
    path: 'menu-obra',
   
    loadChildren: () => import('./core/models/menu-obra/menu-obra.module').then( m => m.MenuObraPageModule),
    resolve:{
      obra: MenuObraService 
    }
  }*/
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
