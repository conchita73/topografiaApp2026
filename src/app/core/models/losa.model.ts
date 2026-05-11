import { Obra } from './obra.model';
import { Tramo } from './tramo.model';
import { Linealosa } from './linealosa.model';

export interface Losas{
    items: Losa[];
}
export interface Losa {
  id: number;
  obraId: number;
  tramoId: number;
  codLosa: string;
  parte: 'superior' | 'inferior' | 'medio';
  // 🔹 Relaciones opcionales (lazy)
  tramo?: Tramo;
  obra?: Obra;
  linealosas?: Linealosa[];
}