import { Injectable } from '@angular/core';
import { ObrasService } from './obras.service';

@Injectable({
  providedIn: 'root'
})
export class MenuObraService {

  constructor(private obraSrv: ObrasService) { }

  resolve(){
    return this.obraSrv.obra2;
  }
}
