import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { ListaComponent } from './lista/lista.component';
import { DetalleComponent } from './detalle/detalle.component';

@NgModule({
  declarations: [ListaComponent, DetalleComponent],
  imports: [NativeScriptCommonModule],
  exports: [ListaComponent, DetalleComponent],
  schemas: [NO_ERRORS_SCHEMA]
})
export class AlumnosModule {}
