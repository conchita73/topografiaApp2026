
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router} from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { Tramo } from '@core/models';
import { ObrasService } from '@core/services/obras.service';

@Component({
  selector: 'app-tramos',
  templateUrl: './tramos.page.html',
  styleUrls: ['./tramos.page.scss'],
})
export class TramosPage implements OnInit {
   id: any;
   tramoId: any;
   nombreTramo: string;
  usuario= {};
  obra= {};
  tramo: Tramo;
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private obrasService: ObrasService) {
    this.usuario=JSON.parse(localStorage.getItem('user'));
    this.obra=JSON.parse(localStorage.getItem('obra'));
  }

  ngOnInit() {
    this.tramoId=this.route.snapshot.params.tramoId;
        console.log('prueba2'+this.tramoId);
    this.obrasService.getTramo(this.tramoId).subscribe((data: Tramo)=>{
      console.log(data);
      this.tramo =data;
      this.nombreTramo = data.nombre;
      localStorage.setItem('tramo', JSON.stringify(this.tramo));
      console.log(this.tramo);
    })}

}
