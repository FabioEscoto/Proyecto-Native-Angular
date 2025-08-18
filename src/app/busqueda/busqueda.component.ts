import { Component } from '@angular/core';

@Component({
  selector: 'app-busqueda',
  templateUrl: './busqueda.component.html',
  styleUrls: ['./busqueda.component.css']
})
export class BusquedaComponent {
  terminoBusqueda: string = '';
  
  resultados = [
    { nombre: 'Producto 1', precio: 10, categoria: 'A' },
    { nombre: 'Producto 2', precio: 20, categoria: 'B' },
    { nombre: 'Producto 3', precio: 30, categoria: 'A' }
  ];

  filtrarResultados() {
    return this.resultados.filter(item =>
      item.nombre.toLowerCase().includes(this.terminoBusqueda.toLowerCase())
    );
  }
  
}
