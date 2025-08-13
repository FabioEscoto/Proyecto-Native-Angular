import { NgModule } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { DetalleRoutingModule } from './detalle-routing.module';
import { DetalleComponent } from './detalle.component';

@NgModule({
  imports: [NativeScriptCommonModule, DetalleRoutingModule],
  declarations: [DetalleComponent],
})
export class DetalleModule {}
