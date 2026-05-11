import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnChanges,
  OnInit,
  SimpleChanges,
  ViewChild,
  OnDestroy
} from '@angular/core';
import { Router, NavigationStart } from '@angular/router';
import { Subscription } from 'rxjs';
import { IonPopover } from '@ionic/angular';

import { AuthService } from 'src/app/core/services/auth.service';
import { Tramo } from 'src/app/core/models';

@Component({
  selector: 'app-header',
  templateUrl: './app-header.component.html',
  styleUrls: ['./app-header.component.scss'],
})
export class AppHeaderComponent implements OnInit, OnChanges, OnDestroy {

  // ======================
  // ViewChild (públicos / decoradores primero)
  // ======================
  @ViewChild('obraPopover', { static: false }) obraPopover?: IonPopover;

  // ======================
  // Inputs
  // ======================
  @Input() title = '';
  @Input() userName = '';

  @Input() showBack = true;
  @Input() backHref = '/obras';

  @Input() showWorkMenu = false;
  @Input() obraId?: number;

  @Input() tramos: Tramo[] = [];

  // ======================
  // Outputs
  // ======================
  @Output() goPaisajes = new EventEmitter<void>();
  @Output() scrollToSection = new EventEmitter<string>();

  // ======================
  // Estado (público)
  // ======================
  tramosExpanded = false;
  expandedTramoId: number | null = null;

   private uid = Math.random().toString(36).slice(2);
  private routerSub?: Subscription;


  // ======================
  // Constructor (ANTES de getters según tu ESLint)
  // ======================
  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    // ✅ Cerrar popover al cambiar la ruta
    this.routerSub = this.router.events.subscribe((ev) => {
      if (ev instanceof NavigationStart) {
        this.closeTramo();
        this.obraPopover?.dismiss();
      }
    });
  }

  // ======================
  // Getters (DESPUÉS del constructor según tu ESLint)
  // ======================
  get initials(): string {
    const name = (this.userName || '').trim();
    if (!name) { return '?'; }

    const parts = name.split(/\s+/);
    const first = parts[0]?.[0] ?? '';
    const second = parts.length > 1 ? parts[1]?.[0] : '';
    return (first + second).toUpperCase();
  }

  get obraMenuBtnId(): string {
    return `obraMenuBtn-${this.uid}`;
  }

  get userPopoverBtnId(): string {
    return `userPopoverBtn-${this.uid}`;
  }

  // ======================
  // Lifecycle
  // ======================
  ngOnInit(): void {
    this.loadUserIfNeeded();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.obraId) {
      this.expandedTramoId = null;
      this.tramosExpanded = false;
    }

    if (changes.userName) {
      this.loadUserIfNeeded();
    }
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
  }

  // ======================
  // Métodos públicos
  // ======================
  goObras(): void {
    this.router.navigateByUrl('/obras');
  }

  onPaisajes(): void {
    this.goPaisajes.emit();
  }

  onScrollTo(id: string): void {
    this.scrollToSection.emit(id);
  }

  toggleTramos(): void {
    this.tramosExpanded = !this.tramosExpanded;
    if (!this.tramosExpanded) {
      this.expandedTramoId = null;
    }
  }

  toggleTramo(tramoId: number): void {
    this.expandedTramoId = this.expandedTramoId === tramoId ? null : tramoId;
  }

  closeTramo(): void {
    this.tramosExpanded = false;
    this.expandedTramoId = null;
  }

  onNavFromPopover(): void {
    this.closeTramo();
    this.obraPopover?.dismiss();
  }

  logout(): void {
    this.authService.logout().subscribe({
      next: () => this.redirectToLogin(),
      error: () => this.redirectToLogin(),
    });
  }

  // ======================
  // Privados (AL FINAL según tu ESLint)
  // ======================

  private redirectToLogin(): void {
    localStorage.removeItem('logged');
    localStorage.removeItem('user');
    this.router.navigateByUrl('/auth/login', { replaceUrl: true });
  }

  private loadUserIfNeeded(): void {
    if (this.userName && this.userName.trim() !== '') { return; }

    const userStr = localStorage.getItem('user');
    if (!userStr) {
      this.userName = 'Usuario';
      return;
    }

    try {
      const u = JSON.parse(userStr);
      this.userName = u?.user?.name ?? u?.name ?? 'Usuario';
    } catch {
      this.userName = 'Usuario';
    }
  }
}
