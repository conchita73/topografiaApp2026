export interface Servicios{
    items: Servicio[];
}

export interface Servicio {
  id: number;
   uuid: string;
  obraId: number;
  nombre: string;
  archivoServicio: string;
}
