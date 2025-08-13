import { NgModule, NO_ERRORS_SCHEMA } from "@angular/core";
import { NativeScriptModule } from "@nativescript/angular";

import { AppComponent } from "./app.component";
import { ListaComponent } from "./features/alumnos/lista/lista.component";
import { DetalleComponent } from "./features/alumnos/detalle/detalle.component";

@NgModule({
  declarations: [
    AppComponent,
    ListaComponent,
    DetalleComponent,
  ],
  imports: [NativeScriptModule],
  bootstrap: [AppComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class AppModule {}
