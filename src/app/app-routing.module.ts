import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
//import { MenuObraService } from './core/services/menu-obra.service';

const routes: Routes = [
  // 🔹 Ruta raíz → redirige al login (a través del módulo "public")
  {
    path: '',
    redirectTo: 'auth/login',
    pathMatch: 'full'
  },

  // 🔹 Módulo de autenticación (público)
  {
    path: 'auth',
    loadChildren: () => import('./public/public.module').then(m => m.PublicModule)
  },

  // 🔹 Página principal (protegida)
  {
    path: 'home',
    loadChildren: () => import('@pages/home/home.module').then(m => m.HomePageModule),
    canActivate: [AuthGuard]
  },

  // 🔹 Módulo de obras
  {
    path: 'obras',
    canActivate: [AuthGuard],
    children: [
      {
        path: '',
        loadChildren: () => import('@pages/obras/obras.module').then(m => m.ObrasPageModule)
      },
      {
        path: ':obraId',
        loadChildren: () => import('@pages/menu-obra/menu-obra.module').then(m => m.MenuObraPageModule)
      },
      {
        path: ':obraId/tramo/:tramoId',
        loadChildren: () => import('@pages/tramos/tramos.module').then(m => m.TramosPageModule)
      }
    ]
  },

  // 🔹 Tramos (acceso directo opcional)
  {
    path: 'tramos',
    canActivate: [AuthGuard],
    children: [
      {
        path: '',
        loadChildren: () => import('@pages/tramos/tramos.module').then(m => m.TramosPageModule)
      },
      {
        path: ':tramo_id',
        loadChildren: () => import('@pages/tramos/tramos.module').then(m => m.TramosPageModule)
      }
    ]
  },

  // 🔹 Añadir nueva obra
  /*{
    path: 'add-obra',
    loadChildren: () => import('@pages/add-obra/add-obra.module').then(m => m.AddObraPageModule)
  },*/

  // Módulos relacionados con mediciones
  /**
   * LOSAS
   */
  {
    path: 'losas/:tramoId',
    loadChildren: () => import('@pages/mediciones/losas/losas.module').then(m => m.LosasPageModule),
     canActivate: [AuthGuard],
  },
  {
    path: 'menu-losas/:codLosa',
    loadChildren: () => import('@pages/mediciones/menu-losas/menu-losas.module').then(m => m.MenuLosasPageModule),
     canActivate: [AuthGuard],
  },
 /* {
    path: 'losa-datos/:codLosa/:parte',
    loadChildren: () => import('@pages/mediciones/losa-datos/losa-datos.module').then(m => m.LosaDatosPageModule)
  },*/
   {
    path: 'losa-datos/:losaId',
    loadChildren: () => import('@pages/mediciones/losa-datos/losa-datos.module').then(m => m.LosaDatosPageModule),
     canActivate: [AuthGuard],
  },
  {
    path: 'update-linealosa/:linealosaId',
    loadChildren: () => import('@pages/mediciones/update-linealosa/update-linealosa.module').then(m => m.UpdateLinealosaPageModule),
     canActivate: [AuthGuard],
  },
  /**
   * PILOTES
   */
 /* {
    path: 'pilotes/:codLosa/:margen',
    loadChildren: () => import('@pages/mediciones/pilotes/pilotes.module').then(m => m.PilotesPageModule)
  },*/
  {
    path: 'pilotes/:tramoId',
    loadChildren: () =>    import('@pages/mediciones/pilotes/pilotes.module').then(m => m.PilotesPageModule),
     canActivate: [AuthGuard],
  },
  {
    path: 'update-pilote/:id',
    loadChildren: () => import('@pages/mediciones/update-pilote/update-pilote.module').then(m => m.UpdatePilotePageModule),
     canActivate: [AuthGuard],
  },
  /**
   * PAISAJE
   */
  /* {
  path: 'paisajes/:id',
  loadChildren: () => import('./pages/paisajes/paisajes.module').then(m => m.PaisajesPageModule),
   canActivate: [AuthGuard],

},*/
  // 🔹 Módulo de planos
 /*{
    path: 'planos',
    loadChildren: () => import('@pages/planos/planos.module').then(m => m.PlanosPageModule)
  },*/
   {
    path: 'paisajes/:obraId',
    loadChildren: () => import('@pages/paisajes/paisajes.module').then(m => m.PaisajesPageModule),
  canActivate: [AuthGuard]
  },
  {
    path: 'planos/:obraId',
    loadChildren: () => import('@pages/planos/planos.module').then(m => m.PlanosPageModule),
  canActivate: [AuthGuard]
  },
  {
  path: 'servicios/:obraId',
  loadChildren: () => import('./pages/servicios/servicios.module').then(m => m.ServiciosPageModule),
  canActivate: [AuthGuard]
},

  // 🔹 Login directo (por compatibilidad)
  {
    path: 'login',
    //loadChildren: () => import('@pages/login/login.module').then(m => m.LoginPageModule)
     redirectTo: 'auth/login',
  pathMatch: 'full'
  },
  // 🔹 Ruta comodín (404)
  {
    path: '**',
    redirectTo: 'auth/login'
  },

];

@NgModule({
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
