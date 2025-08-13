import { NgModule } from '@angular/core';
import { NativeScriptRouterModule } from '@nativescript/angular';
import { Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: '/alumnos/lista',
    pathMatch: 'full',
  },
  {
    path: 'alumnos/lista',
    loadChildren: () =>
      import('./features/alumnos/lista/lista.module').then((m) => m.ListaModule),
  },
  {
    path: 'alumnos/detalle',
    loadChildren: () =>
      import('./features/alumnos/detalle/detalle.module').then((m) => m.DetalleModule),
  },
];

@NgModule({
  imports: [NativeScriptRouterModule.forRoot(routes)],
  exports: [NativeScriptRouterModule],
})
export class AppRoutingModule {}
