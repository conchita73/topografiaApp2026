import { Injectable } from '@angular/core';
import { ObrasService } from '@core/services/obras.service';

@Injectable({
  providedIn: 'root'
})
export class MenuObraService {
  constructor(private obraSrv: ObrasService) {}

  /**
   * Retorna la obra actualmente seleccionada en el sistema.
   */
  getObraActual() {
    return this.obraSrv.obraActual;
  }

  /**
   * Establece la obra activa que se usará en el resto de componentes.
   */
  setObraActual(obra: any) {
    this.obraSrv.obraActual = obra;
  }
}
