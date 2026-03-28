import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-nav',
  imports: [RouterLink, RouterLinkActive, MatIconModule],
  template: `
    <nav class="glass-nav fixed top-0 left-0 right-0 z-50 border-b border-white/5">
      <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a routerLink="/" class="flex items-center gap-2 group">
          <div class="w-10 h-10 primary-gradient rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
            <mat-icon class="text-on-primary">bolt</mat-icon>
          </div>
          <span class="text-xl font-bold tracking-tighter uppercase italic">FitCore Arena</span>
        </a>

        <div class="hidden md:flex items-center gap-8">
          <a routerLink="/" routerLinkActive="text-primary" [routerLinkActiveOptions]="{exact: true}" class="text-sm font-medium hover:text-primary transition-colors">Training</a>
          <a routerLink="/programs" class="text-sm font-medium hover:text-primary transition-colors">Programs</a>
          <a routerLink="/facility" class="text-sm font-medium hover:text-primary transition-colors">Facility</a>
          <a routerLink="/about" class="text-sm font-medium hover:text-primary transition-colors">About</a>
        </div>

        <div class="flex items-center gap-4">
          <a routerLink="/login" class="text-sm font-medium hover:text-primary transition-colors px-4 py-2">Log In</a>
          <a routerLink="/join" class="primary-gradient text-on-primary text-sm font-bold px-6 py-2 rounded-full kinetic-glow transition-all">Join Now</a>
        </div>
      </div>
    </nav>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Nav {}
