import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { ChangeDetectorRef } from "@angular/core";
import { Observable, throwError } from "rxjs";
import { Obra } from '../models/obras/obra.model';
import { Tramo } from '../models/obras/obra.model';
import { Losa } from '../models/obras/obra.model';
import { Linealosa } from '../models/obras/obra.model';
import { Pilote } from '../models/obras/obra.model';
import { Plano } from '../models/obras/obra.model';
import { catchError } from "rxjs/operators";
import { BehaviorSubject } from "rxjs";


@Injectable({
    providedIn:'root'
})
export class ObrasService {

    /*private showObra =new BehaviorSubject<{}>({});
    $getShowObra = this.showObra.asObservable();*/
    private _obra:any={};

    get obra2(){
        return this._obra;
    };
    set obra2(obra){
        this._obra = obra;
    }

    apiUrl='http://localhost/topografia/public/api';
    constructor(private http:HttpClient){ }

    getObras(): Observable<Obra[]> {
        return this.http.get<Obra[]>(`${this.apiUrl}/obra`);
    }

    getObra(obra_id:number):Observable<Obra>{
        return this.http.get<Obra>(`${this.apiUrl}/obra/${obra_id}`);
        
    }
    tramoObra(obra_id:number):Observable<Obra>{
        return this.http.get<Obra>(`${this.apiUrl}/tramos/${obra_id}`);
    }
    planoObra(obra_id:number):Observable<Obra>{
        return this.http.get<Obra>(`${this.apiUrl}/planos/${obra_id}`);
    }
    getTramo(tramo_id:number):Observable<Tramo>{
        return this.http.get<Tramo>(`${this.apiUrl}/tramo/${tramo_id}`);
    }
    losaObra(tramo_id:number):Observable<Losa>{
        return this.http.get<Losa>(`${this.apiUrl}/obraLosa/${tramo_id}`);
    }
    getLosa(codLosa:any):Observable<Losa>{
        return this.http.get<Losa>(`${this.apiUrl}/losa/${codLosa}`);
    }
    getParteLosa(codLosa:string,parte:string):Observable<Linealosa>{
        return this.http.get<Linealosa>(`${this.apiUrl}/parteLosa/${codLosa}/${parte}`);
    }
    editLinealosa(lineaLosaId:number){
        return this.http.get<Linealosa>(`${this.apiUrl}/editLinealosa/${lineaLosaId}`);

    }
    actualizarLinealosa(linealosaId:number,linealosa: Linealosa):Observable<Linealosa>{
        
        return this.http.put<Linealosa>(`${this.apiUrl}/updateLinealosa/${linealosaId}`,linealosa);
       
      }
    private handleError(error:any):Observable<any>{
        console.error('A ocurrido un error',error);
        return throwError(error.message || error);
    }
    getUserObras(userId:number): Observable<Obra[]> {
        return this.http.get<Obra[]>(`${this.apiUrl}/pruebaUsuarios/${userId}`);
    }

    addObra(obra: Obra):  Observable<Obra> {
        return this.http.post<Obra>(`${this.apiUrl}/obra`,obra);
    }

    updateObra(obraId:number,obra: Obra):  Observable<Obra> {
      return this.http.put<Obra>(`${this.apiUrl}/obra/${obraId}`,obra);
    }

    deleteObra(obraId:number): Observable<Obra> {
        return this.http.delete<Obra>(`${this.apiUrl}/obra/${obraId}`);

    }

    showObra(obraId:number,obra: Obra):  Observable<Obra> {
        
            return this.http.put<Obra>(`${this.apiUrl}/obra/${obraId}`,obra);
    }

   /* sendShowObra(data:any){}*/
   //Pilotes//
   getPiloteLosa(codLosa:string,margen:string): Observable<Pilote[]>{
    return this.http.get<Pilote[]>(`${this.apiUrl}/piloteLosa/${codLosa}/${margen}`);

   }
   
   editPilote(piloteId:number){
    return this.http.get<Pilote>(`${this.apiUrl}/editPilote/${piloteId}`);

}
actualizarPilote(piloteId:number,pilote: Pilote):Observable<Pilote>{
        
    return this.http.put<Pilote>(`${this.apiUrl}/updatePilote/${piloteId}`,pilote);
   
  }
  getPlanosObra(obraId:number):Observable<Plano[]>{
    return this.http.get<Plano[]>(`${this.apiUrl}/planos/${obraId}`);
}
  
}