import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { leerAhora } from '../../store/favoritos.actions';

@Component({
  selector: 'app-favoritos',
  templateUrl: './favoritos.component.html'
})
export class FavoritosComponent {
  favoritos$ = this.store.select(state => state.favoritos.favoritos);

  constructor(private store: Store<{ favoritos: any }>) {}

  leerAhora(libro: any) {
    this.store.dispatch(leerAhora({ libro }));
  }
}
