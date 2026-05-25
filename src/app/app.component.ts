import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router, Event } from '@angular/router';
import { SyncService } from './core/services/sync.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
/*export class AppComponent {
  constructor(private http: HttpClient) {
    http.get('http://localhost/topografia/public/api/obras').subscribe();
  }
}*/
export class AppComponent {

  constructor(private router: Router, private syncService: SyncService) {

    // LOG DE TODA LA NAVEGACIÓN
    this.router.events.subscribe((event: Event) => {
      //console.log('ROUTER EVENT:', event);
    });

  }

}
