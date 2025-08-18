import { createAction, props } from '@ngrx/store';

export const agregarFavorito = createAction(
  '[Favoritos] Agregar',
  props<{ libro: any }>()
);

export const leerAhora = createAction(
  '[Favoritos] Leer Ahora',
  props<{ libro: any }>()
);
