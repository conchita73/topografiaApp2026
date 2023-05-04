import { HttpClient } from '@angular/common/http';
import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router} from '@angular/router';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ObrasService } from '../../services/obras.service';
import { Obra } from '../obras/obra.model';
import { Losa } from '../obras/obra.model';
import { AuthService } from '../../services/auth.service';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-menu-losas',
  templateUrl: './menu-losas.page.html',
  styleUrls: ['./menu-losas.page.scss'],
})
export class MenuLosasPage implements OnInit {
  codLosa:any;
  losa={};
   usuario={};
  obra={};
  tramo={};
  showSubMenu = false;

  constructor(
    private route:ActivatedRoute,
    private router: Router,
    private obrasService:ObrasService,
    private http:HttpClient,
  ) { 
    this.usuario=JSON.parse(localStorage.getItem('user'));
    this.obra=JSON.parse(localStorage.getItem('obra'));
    this.tramo=JSON.parse(localStorage.getItem('tramo'));
    this.losa=JSON.parse(localStorage.getItem('losa'));
  }

  ngOnInit() {
    this.codLosa=this.route.snapshot.params['codLosa'];
    
        console.log("prueba"+this.codLosa);
        this.obrasService.getLosa(this.codLosa).subscribe((data:Losa)=>{
          this.losa =data;
         // this.codLosa= data.codLosa;
          localStorage.setItem('losa', JSON.stringify(this.losa));
          console.log(this.losa);
        })
  }
  toggleSubMenu() {
    this.showSubMenu= !this.showSubMenu;
  }

}
