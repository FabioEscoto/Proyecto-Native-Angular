import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'  // Esto hace que el servicio sea singleton y global
})
export class AlumnosService {
  private alumnos = [
    { id: 1, nombre: 'Juan Pérez', edad: 20 },
    { id: 2, nombre: 'Ana Gómez', edad: 22 },
    { id: 3, nombre: 'Luis Martínez', edad: 21 },
  ];

  getAlumnos() {
    return this.alumnos;
  }

  getAlumnoById(id: number) {
    return this.alumnos.find(a => a.id === id);
  }
}
