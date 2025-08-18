import { Component } from '@angular/core';
import { Store } from '@ngrx/store';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent {
  leyendo$ = this.store.select(state => state.favoritos.leyendo);

  constructor(private store: Store<{ favoritos: any }>) {}
}
