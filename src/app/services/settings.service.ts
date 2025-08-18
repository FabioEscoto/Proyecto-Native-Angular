import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SettingsService {
  private key = 'usuario';

  setUsuario(nombre: string) {
    localStorage.setItem(this.key, nombre);
  }

  getUsuario(): string {
    return localStorage.getItem(this.key) || 'Invitado';
  }
}

