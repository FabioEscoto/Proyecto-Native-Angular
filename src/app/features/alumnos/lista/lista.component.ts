import { Component, OnInit } from '@angular/core';
import { AlumnosService } from '../../../services/alumnos.service';

@Component({
  selector: 'ns-lista',
  templateUrl: './lista.component.html',
})
export class ListaComponent implements OnInit {
  alumnos = [];

  constructor(private alumnosService: AlumnosService) {}

  ngOnInit(): void {
    this.alumnos = this.alumnosService.getAlumnos();
  }
}
