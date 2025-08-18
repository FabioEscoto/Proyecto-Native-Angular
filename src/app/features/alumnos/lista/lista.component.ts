import { Component, ViewChild, ElementRef } from "@angular/core";

@Component({
  selector: "ns-listado",
  templateUrl: "./listado.component.tns.html"
})
export class ListadoComponent {
  @ViewChild("icono", { static: true }) icono: ElementRef;

  animarIcono() {
    const lbl = this.icono.nativeElement;
    lbl.animate({
      rotate: 360,
      duration: 500
    }).then(() => {
      // Volvemos a la posición original
      lbl.rotate = 0;
    });
    
  }
}



