import { Component } from '@angular/core';
import { SettingsService } from '../../services/settings.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html'
})
export class SettingsComponent {
  usuario: string;

  constructor(private settings: SettingsService) {
    this.usuario = this.settings.getUsuario();
  }

  guardar() {
    this.settings.setUsuario(this.usuario);
    alert('Usuario guardado!');
  }
}
