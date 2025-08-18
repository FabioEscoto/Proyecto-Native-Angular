import { createReducer, on } from '@ngrx/store';
import { agregarFavorito, leerAhora } from './favoritos.actions';

export const initialState = {
  favoritos: [],
  leyendo: []
};

export const favoritosReducer = createReducer(
  initialState,
  on(agregarFavorito, (state, { libro }) => ({
    ...state,
    favoritos: [...state.favoritos, libro]
  })),
  on(leerAhora, (state, { libro }) => ({
    ...state,
    leyendo: [...state.leyendo, libro]
  }))
);
