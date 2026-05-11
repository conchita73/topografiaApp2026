export interface Planos{
    items: Plano[];
}

export interface Plano {
  id: number;
   uuid: string;
  obraId: number;
  nombre: string;
  archivoPlano: string;
}
