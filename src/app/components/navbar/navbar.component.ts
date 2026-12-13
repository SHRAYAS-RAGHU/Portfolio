import {
  Component,
  Output,
  EventEmitter,
  inject,
  signal,
  HostListener
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../services/theme.service';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  template: `
    <nav
      class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      [class.navbar-glass]="isScrolled()"
      [class.navbar-open]="mobileMenuOpen()">

      <div class="section-container">
        <div class="flex items-center justify-between h-[72px]">

          <a routerLink="/" aria-label="Shrayas Raghunathan home" class="monogram" (click)="closeMobileMenu()">SR</a>

          <!-- DESKTOP NAV -->
          <div class="hidden lg:flex items-center gap-1">
            @for (link of navLinks; track link.path) {
              <a
                [routerLink]="link.path"
                routerLinkActive="active-nav-link"
                [routerLinkActiveOptions]="{ exact: link.path === '/' }"
                class="nav-link">
                {{ link.label }}
              </a>
            }
          </div>

          <!-- ACTIONS -->
          <div class="flex items-center sm:gap-2">


            <button
              class="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all duration-200"
              aria-label="Search" title="Search (⌘K / Ctrl K)"
              (click)="openCommandPalette.emit(); closeMobileMenu()">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
            </button>

            <!-- Theme toggle -->
            <button
              class="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-all duration-200"
              (click)="themeService.toggle()"
              [title]="themeService.isDark() ? 'Switch to light mode' : 'Switch to dark mode'">
              <svg *ngIf="themeService.isDark()" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 3v1m0 16v1m8.66-9h-1M4.34 12h-1m15.07-6.07l-.71.71M6.34 17.66l-.71.71M17.66 17.66l-.71-.71M6.34 6.34l-.71-.71M12 7a5 5 0 100 10A5 5 0 0012 7z"/>
              </svg>
              <svg *ngIf="!themeService.isDark()" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
              </svg>
            </button>

            <!-- Download Resume -->
            <a
              [href]="personal()?.resumeUrl || 'assets/resume.pdf'"
              class="btn-primary text-sm py-2 px-4">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
              Resume
            </a>

            <!-- Mobile hamburger -->
            <button
              aria-label="Navigation menu" [attr.aria-expanded]="mobileMenuOpen()" class="lg:hidden p-2 text-slate-400 hover:text-white"
              (click)="toggleMobileMenu()">
              <svg *ngIf="mobileMenuOpen()" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
              <svg *ngIf="!mobileMenuOpen()" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- MOBILE MENU -->
        @if (mobileMenuOpen()) {
          <div class="lg:hidden mobile-menu py-4 border-t border-blue-900/30 max-h-[calc(100vh-72px)] overflow-y-auto">
            @for (link of navLinks; track link.path) {
              <a
                [routerLink]="link.path"
                routerLinkActive="active-mobile-link"
                class="block py-3 px-2 text-slate-300 hover:text-blue-400 font-body text-base transition-colors"
                (click)="closeMobileMenu()">
                {{ link.label }}
              </a>
            }
            <a
              [href]="personal()?.resumeUrl || 'assets/resume.pdf'"
              download="Shrayas_Raghunathan_Resume.pdf"
              class="mt-3 btn-primary w-full justify-center text-sm">
              Download Resume
            </a>
          </div>
        }
      </div>
    </nav>
  `,
  styles: [`
    nav { background:var(--base); border-bottom:1px solid var(--rule); }
    .monogram { font:600 32px/1 'Source Serif 4', Georgia, serif; letter-spacing:-.11em; color:var(--accent); padding-right:5px; }
    .nav-link { margin:0 13px; padding:9px 0; font-size:15px; color:var(--secondary); border-bottom:1px solid transparent; }
    .active-nav-link, .nav-link:hover, .active-mobile-link { color:var(--ink); border-color:var(--accent); }
    @media(max-width:360px) { .btn-primary { padding:9px; } .btn-primary svg { display:none; } }
  `]
})
export class NavbarComponent {
  @Output() openCommandPalette = new EventEmitter<void>();

  themeService = inject(ThemeService);
  private dataService = inject(DataService);

  isScrolled     = signal(false);
  mobileMenuOpen = signal(false);
  personal       = signal<any>(null);

  navLinks = [
    { label: 'Home',          path: '/' },
    { label: 'Experience',    path: '/experience' },
    { label: 'Projects',      path: '/projects' },
    { label: 'System Design', path: '/system-design' },
    { label: 'Research',      path: '/research' },
    { label: 'Timeline',      path: '/timeline' },
  ];

  constructor() {
    this.dataService.getPersonal().subscribe(p => this.personal.set(p));
    this.onScroll();
  }

  toggleMobileMenu() {
    this.mobileMenuOpen.set(!this.mobileMenuOpen());
  }

  closeMobileMenu() {
    this.mobileMenuOpen.set(false);
  }

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled.set(window.scrollY > 60);
  }
}
