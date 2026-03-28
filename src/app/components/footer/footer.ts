import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, MatIconModule],
  template: `
    <footer class="bg-surface-container-lowest border-t border-white/5 pt-20 pb-10">
      <div class="max-w-7xl mx-auto px-6">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div class="col-span-1 md:col-span-1">
            <a routerLink="/" class="flex items-center gap-2 mb-6 group">
              <div class="w-10 h-10 primary-gradient rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                <mat-icon class="text-on-primary">bolt</mat-icon>
              </div>
              <span class="text-xl font-bold tracking-tighter uppercase italic">FitCore Arena</span>
            </a>
            <p class="text-on-surface-variant text-sm leading-relaxed mb-6">
              The elite performance training facility and digital platform for high-performance athletes.
            </p>
            <div class="flex gap-4">
              <a href="#" class="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-primary transition-colors">
                <mat-icon class="text-sm">facebook</mat-icon>
              </a>
              <a href="#" class="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-primary transition-colors">
                <mat-icon class="text-sm">camera</mat-icon>
              </a>
              <a href="#" class="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-primary transition-colors">
                <mat-icon class="text-sm">alternate_email</mat-icon>
              </a>
            </div>
          </div>

          <div>
            <h4 class="text-sm font-bold uppercase tracking-widest mb-6">Training</h4>
            <ul class="space-y-4">
              <li><a href="#" class="text-on-surface-variant hover:text-primary transition-colors text-sm">Strength & Conditioning</a></li>
              <li><a href="#" class="text-on-surface-variant hover:text-primary transition-colors text-sm">Speed & Agility</a></li>
              <li><a href="#" class="text-on-surface-variant hover:text-primary transition-colors text-sm">Recovery & Mobility</a></li>
              <li><a href="#" class="text-on-surface-variant hover:text-primary transition-colors text-sm">Nutrition Coaching</a></li>
            </ul>
          </div>

          <div>
            <h4 class="text-sm font-bold uppercase tracking-widest mb-6">Company</h4>
            <ul class="space-y-4">
              <li><a href="#" class="text-on-surface-variant hover:text-primary transition-colors text-sm">About Us</a></li>
              <li><a href="#" class="text-on-surface-variant hover:text-primary transition-colors text-sm">Our Coaches</a></li>
              <li><a href="#" class="text-on-surface-variant hover:text-primary transition-colors text-sm">Careers</a></li>
              <li><a href="#" class="text-on-surface-variant hover:text-primary transition-colors text-sm">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 class="text-sm font-bold uppercase tracking-widest mb-6">Newsletter</h4>
            <p class="text-on-surface-variant text-sm mb-6">Get the latest training insights and facility updates.</p>
            <form class="flex gap-2">
              <input type="email" placeholder="Email address" class="bg-surface-container-high border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-primary w-full">
              <button class="primary-gradient text-on-primary px-4 py-2 rounded-lg kinetic-glow transition-all">
                <mat-icon>arrow_forward</mat-icon>
              </button>
            </form>
          </div>
        </div>

        <div class="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p class="text-on-surface-variant text-xs">© 2026 FitCore Arena. All rights reserved.</p>
          <div class="flex gap-8">
            <a href="#" class="text-on-surface-variant hover:text-primary transition-colors text-xs">Privacy Policy</a>
            <a href="#" class="text-on-surface-variant hover:text-primary transition-colors text-xs">Terms of Service</a>
            <a href="#" class="text-on-surface-variant hover:text-primary transition-colors text-xs">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {}
