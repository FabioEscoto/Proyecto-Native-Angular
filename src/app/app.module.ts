import { NgModule, NO_ERRORS_SCHEMA } from "@angular/core";
import { NativeScriptModule } from "@nativescript/angular";

import { AppComponent } from "./app.component";
import { ListaComponent } from "./features/alumnos/lista/lista.component";
import { DetalleComponent } from "./features/alumnos/detalle/detalle.component";
import { MinLengthDirective } from './directives/min-length.directive';
import { StoreModule } from '@ngrx/store';
import { favoritosReducer } from './store/favoritos.reducer';




@NgModule({
  declarations: [
    AppComponent,
    ListaComponent,
    DetalleComponent,
       MinLengthDirective,
  ],
  imports: [NativeScriptModule],
  [
    StoreModule.forRoot({ favoritos: favoritosReducer }),
  
  ],
  
  bootstrap: [AppComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class AppModule {}
