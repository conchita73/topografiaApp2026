import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-footer',
  templateUrl: './app-footer.component.html',
  styleUrls: ['./app-footer.component.scss'],
})
export class AppFooterComponent {

  @Input() obraId?: number;
  @Input() year: number = new Date().getFullYear();

  constructor(private router: Router) {}


}

