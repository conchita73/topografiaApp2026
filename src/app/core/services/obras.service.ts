import { HttpClient, HttpHeaders  } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Observable, throwError, from } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { StorageService } from './storage.service';
import { Obra, Tramo, Losa, Linealosa, Pilote, Paisaje } from '@core/models';



@Injectable({
  providedIn: 'root'
})
export class ObrasService {

  // Usa la IP real que ya funciona
  private apiUrl =  environment.apiUrl;;

  private obraActualInterna: Obra | null = null;
  private tramosActualesInternos: Tramo[] = [];

 constructor(
  private http: HttpClient,
  private storageService: StorageService
) {}

  // =========================================================
  // 🔹 Getter / Setter global para la obra actual
  // =========================================================
  public get obraActual(): Obra | null {
    if (!this.obraActualInterna) {
      const stored = localStorage.getItem('obra');
      if (stored) {
        this.obraActualInterna = JSON.parse(stored);
      }
    }
    return this.obraActualInterna;
  }


  public set obraActual(obra: Obra | null) {
    this.obraActualInterna = obra;
    if (obra) {
      localStorage.setItem('obra', JSON.stringify(obra));
    } else {
      localStorage.removeItem('obra');
    }
  }
 // =========================================================
  // OBRAS
  // =========================================================

 getObras(): Observable<Obra[]> {
    return this.http.get<Obra[]>(`${this.apiUrl}/obras`, this.getAuthOptions())
      .pipe(catchError(this.handleError));
  }

  getObra(id: number): Observable<Obra> {
    return this.http.get<Obra>(`${this.apiUrl}/obras/${id}`, this.getAuthOptions())
      .pipe(catchError(this.handleError));
  }

  addObra(obra: Obra): Observable<Obra> {
    return this.http.post<Obra>(`${this.apiUrl}/obras`, obra, this.getAuthOptions())
      .pipe(catchError(this.handleError));
  }

  updateObra(id: number, obra: Obra): Observable<Obra> {
    return this.http.put<Obra>(`${this.apiUrl}/obras/${id}`, obra, this.getAuthOptions())
      .pipe(catchError(this.handleError));
  }

  deleteObra(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/obras/${id}`, this.getAuthOptions())
      .pipe(catchError(this.handleError));
  }

  getUserObras(userId: number): Observable<Obra[]> {
    return this.http.get<Obra[]>(`${this.apiUrl}/pruebaUsuarios/${userId}`, this.getAuthOptions())
      .pipe(catchError(this.handleError));
  }

  // =========================================================
  // TRAMOS
  // =========================================================

 getTramos(obraId: number): Observable<Tramo[]> {
    return this.http.get<Tramo[]>(`${this.apiUrl}/obras/${obraId}/tramos`, this.getAuthOptions())
      .pipe(catchError(this.handleError));
  }

  getTramo(id: number): Observable<Tramo> {
    return this.http.get<Tramo>(`${this.apiUrl}/tramos/${id}/detalle`, this.getAuthOptions())
      .pipe(catchError(this.handleError));
  }

  tramoObra(obraId: number): Observable<Tramo[]> {
    return this.getTramos(obraId);
  }

  getTramosActuales(): Tramo[] {
    if (!this.tramosActualesInternos || this.tramosActualesInternos.length === 0) {
      const stored = localStorage.getItem('tramos');
      if (stored) {
        this.tramosActualesInternos = JSON.parse(stored) as Tramo[];
      }
    }
    return this.tramosActualesInternos ?? [];
  }

  setTramosActuales(tramos: Tramo[]): void {
    this.tramosActualesInternos = tramos ?? [];
    localStorage.setItem('tramos', JSON.stringify(this.tramosActualesInternos));
  }


  // =========================================================
  //  LOSAS
  // =========================================================

  getLosas(tramoId: number): Observable<Losa[]> {
    return this.http.get<Losa[]>(`${this.apiUrl}/tramos/${tramoId}/losas`, this.getAuthOptions())
      .pipe(catchError(this.handleError));
  }

  getLosa(id: number): Observable<Losa> {
    return this.http.get<Losa>(`${this.apiUrl}/losas/${id}`, this.getAuthOptions())
      .pipe(catchError(this.handleError));
  }

  getLosaDatos(losaId: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/losas/${losaId}`, this.getAuthOptions());
  }

  losaObra(tramoId: number): Observable<Losa[]> {
    return this.getLosas(tramoId);
  }


  // =========================================================
  //  LINEALOSA
  // =========================================================

 getLineaLosa(losaId: number): Observable<Linealosa> {
    return this.http.get<Linealosa>(`${this.apiUrl}/linealosa/${losaId}`, this.getAuthOptions())
      .pipe(catchError(this.handleError));
  }


 updateLineaLosa(id: number, linealosa: any): Observable<Linealosa> {
  return this.http.put<Linealosa>(`${this.apiUrl}/linealosa/${id}`, linealosa, this.getAuthOptions())
    .pipe(
      catchError((error) => {
        console.log('No se pudo guardar línea de losa online. Guardando en cola offline:', error);

        return from(
          this.storageService.addToQueue({
            type: 'linealosa-update',
            id,
            data: linealosa
          }).then(() => ({
            ...linealosa,
            id,
            offline: true
          } as any))
        );
      })
    );
}
syncLineaLosa(id: number, linealosa: any): Observable<Linealosa> {
  return this.http.put<Linealosa>(`${this.apiUrl}/linealosa/${id}`, linealosa, this.getAuthOptions())
    .pipe(catchError(this.handleError));
}


  // =========================================================
  //  PILOTES
  // =========================================================

 getPilote(id: number): Observable<Pilote> {
    return this.http.get<Pilote>(`${this.apiUrl}/pilotes/${id}`, this.getAuthOptions())
      .pipe(catchError(this.handleError));
  }

  getPilotesByTramo(tramoId: number): Observable<Pilote[]> {
    return this.http.get<Pilote[]>(`${this.apiUrl}/tramos/${tramoId}/pilotes`, this.getAuthOptions());
  }


 updatePilote(id: number, pilote: any): Observable<Pilote> {
  return this.http.put<Pilote>(`${this.apiUrl}/pilotes/${id}`, pilote, this.getAuthOptions())
    .pipe(
      catchError((error) => {
        console.log('No se pudo guardar pilote online. Guardando en cola offline:', error);

        return from(
          this.storageService.addToQueue({
            type: 'pilote-update',
            id,
            data: pilote
          }).then(() => ({
            ...pilote,
            id,
            offline: true
          } as any))
        );
      })
    );
}
syncPilote(id: number, pilote: any): Observable<Pilote> {
  return this.http.put<Pilote>(`${this.apiUrl}/pilotes/${id}`, pilote, this.getAuthOptions())
    .pipe(catchError(this.handleError));
}

  getPiloteLosa(codLosa: string, margen: string): Observable<Pilote[]> {
    return this.http.get<Pilote[]>(`${this.apiUrl}/piloteLosa/${codLosa}/${margen}`, this.getAuthOptions())
      .pipe(catchError(this.handleError));
  }

  actualizarPilote(id: number, pilote: Pilote): Observable<Pilote> {
    return this.updatePilote(id, pilote);
  }

  // =========================================================
  // PLANOS
  // =========================================================

   getPlanosByObra(obraId: number) {
    return this.http.get<any[]>(`${this.apiUrl}/obras/${obraId}/planos`, this.getAuthOptions());
  }

  // =========================================================
  //  PAISAJES
  // =========================================================

   getPaisajesByObra(obraId: number): Observable<Paisaje[]> {
    return this.http.get<Paisaje[]>(`${this.apiUrl}/obras/${obraId}/paisajes`, this.getAuthOptions())
      .pipe(catchError(this.handleError));
  }

  // =========================================================
  // SERVICIOS
  // =========================================================

   getServiciosByObra(obraId: number) {
    return this.http.get<any[]>(`${this.apiUrl}/obras/${obraId}/servicios`, this.getAuthOptions());
  }

  // =========================================================
  //  MANEJO DE ERRORES
  // =========================================================
  private handleError(error: any): Observable<never> {
    console.error('Error en ObrasService:', error);
    return throwError(() => new Error(error.message || 'Error del servidor'));
  }
// =========================================================
  // CABECERA TOKEN
  // =========================================================
  private getAuthOptions() {
    const token = localStorage.getItem('token');

    let headers = new HttpHeaders();
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    return { headers };
  }

}


