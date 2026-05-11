// Si usas ESLint (Angular moderno):
/* eslint-disable @typescript-eslint/naming-convention */

// Si usas TSLint (proyectos antiguos):
// tslint:disable-next-line: variable-name
import { Losa } from './losa.model';

export interface LineasLosas{
    prueba: Linealosa[];
}

export interface Linealosa {
  id: number;
  losa_id: number;

  pk: number;
  crasante: number;
  peralteMI: number;
  peralteMD: number;

  ai_ancho: number;
  ai_ct: number;
  ai_cc: number;

  pm1_ancho: number;
  pm1_ct: number;
  pm1_cc: number;

  eje_ct: number;
  eje_cc: number;

  pm2_ancho: number;
  pm2_ct: number;
  pm2_cc: number;

  ad_ancho: number;
  ad_ct: number;
  ad_cc: number;
  losa?: Losa;
}
