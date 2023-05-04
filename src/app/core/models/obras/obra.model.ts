export interface Obras{
    items: Obra[];
}


export interface Obra {
    id:number;
    nombre: string;
    ciudad: string;
    pais :string;
}

export interface Tramo {
    id:number;
    nombre: string;
    obra_id:number;
}
export interface Losas{
    items: Losa[];
}

export interface Losa {
    id:number;
    codLosa: string;
    obra_id:number;
    tramo_id:number;
    parte: string;
}

export interface LineasLosas{
    prueba: Linealosa[];
}

export interface Linealosa {
    id: number;
    losa_id: number;
    pk: number;
    crasante:number;
    peralteMI:number;
    peralteMD:number;
    ai_ancho: number;
    ai_ct: number;
    ai_cc: number;
    pm1_ancho: number;
    pm1_ct:number;
    pm1_cc:number;
    eje_ct:number;
    eje_cc:number;
    pm2_ancho:number;
    pm2_ct:number;
    pm2_cc:number;
    ad_ancho:number;
    ad_ct: number;
    ad_cc: number;
}
export interface Pilotes{
    itemsPilote: Pilote[];
}
export interface Pilote {
    id: number;
    obra_id:number;
    tramo_id:number;
    codLosa:string;
    user_id:number;
    estacion_id:number;
    plano_id:number;
    paginas:number;
    numPilote:number;
    margen:string;
    diametro:number;
    pk:number;
    distancia:number;
    xproyecto:number;
    yproyecto:number;
    xterreno:number;
    yterreno:number;
    coronacion:number;
    coronacionpro:number;
    fundacion:number;
    fundacionpro:number;
    altura:number;
    medicion:number;
    observaciones:string;       
       
}
export interface Planos{
    items: Plano[];
}

export interface Plano{
    id:number;
    
    obra_id: number;
    nombre:string;
    archivoPlano:string;
    
}