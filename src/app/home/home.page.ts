import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { AuthService } from '../core/services/auth.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {
  user_name:string=""
  http: any;

  constructor(private authService:AuthService) {}
  ngOnInit(): void{
    //Called after the constructor, initializing input properties, and the firs call to ngOn Changes.
    //Add 'implements OnInit' to the class.
    this.authService.user().subscribe(user => {
      console.log(user);
      if(user.success){
        this.user_name = user.user.name;
        /*this.http.get('http://localhost/topografia/api/obra').subscribe(console.log)*/
      }
    })
  }

}
