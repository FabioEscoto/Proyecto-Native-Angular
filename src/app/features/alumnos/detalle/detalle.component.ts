import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AlumnosService } from '../../../services/alumnos.service';

@Component({
  selector: 'ns-detalle',
  templateUrl: './detalle.component.html',
})
export class DetalleComponent implements OnInit {
  alumno: any;

  constructor(
    private route: ActivatedRoute,
    private alumnosService: AlumnosService
  ) {}

  ngOnInit(): void {
    const id = +this.route.snapshot.params['id']; // Obtener parámetro id
    this.alumno = this.alumnosService.getAlumnoById(id);
  }
}
