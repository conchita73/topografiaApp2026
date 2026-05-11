// Si usas ESLint (Angular moderno):
/* eslint-disable @typescript-eslint/naming-convention */

// Si usas TSLint (proyectos antiguos):
// tslint:disable-next-line: variable-name
export interface Pilotes{
    itemsPilote: Pilote[];
}
export interface Pilote {
    id: number;
    obra_id: number;
    tramo_id: number;
    losa_id: number;
    user_id: number;
    estacion_id: number;
    plano_id: number;
    paginas: number;
    numPilote: number;
    margen: string;
    diametro: number;
    pk: number;
    distancia: number;
    xproyecto: number;
    yproyecto: number;
    xterreno: number;
    yterreno: number;
    coronacion: number;
    coronacionpro: number;
    fundacion: number;
    fundacionpro: number;
    altura: number;
    medicion: number;
    observaciones: string;

    // 🔥 Relaciones (opcional, llegan cuando usas with() en Laravel)
    obra?: any;
    tramo?: any;
    losa?: any;
    user?: any;
    estacion?: any;
    plano?: any;

}