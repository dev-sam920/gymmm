import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {ReactiveFormsModule, FormBuilder, Validators} from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [RouterLink, MatIconModule, ReactiveFormsModule],
  template: `
    <main class="min-h-screen pt-40 pb-20 px-6 flex items-center justify-center relative overflow-hidden">
      <!-- Background Elements -->
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] opacity-10"></div>
      </div>

      <div class="w-full max-w-md">
        <div class="bg-surface-container p-10 rounded-3xl border border-white/5 shadow-kinetic relative z-10">
          <div class="text-center mb-10">
            <a routerLink="/" class="inline-flex items-center gap-2 mb-8 group">
              <div class="w-10 h-10 primary-gradient rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                <mat-icon class="text-on-primary">bolt</mat-icon>
              </div>
              <span class="text-xl font-bold tracking-tighter uppercase italic">FitCore Arena</span>
            </a>
            <h1 class="text-3xl font-black tracking-tighter uppercase italic mb-2">Welcome Back</h1>
            <p class="text-on-surface-variant text-sm">Access your elite performance dashboard.</p>
          </div>

          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-6">
            <div>
              <label for="login-email" class="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Email Address</label>
              <input 
                id="login-email"
                type="email" 
                formControlName="email"
                placeholder="athlete@fitcore.com" 
                class="w-full bg-surface-container-high border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
              >
            </div>
            
            <div>
              <div class="flex justify-between items-center mb-2">
                <label for="login-password" class="block text-xs font-bold uppercase tracking-widest text-on-surface-variant">Password</label>
                <a href="#" class="text-xs text-primary hover:underline">Forgot?</a>
              </div>
              <input 
                id="login-password"
                type="password" 
                formControlName="password"
                placeholder="••••••••" 
                class="w-full bg-surface-container-high border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
              >
            </div>

            <button 
              type="submit" 
              [disabled]="loginForm.invalid"
              class="w-full primary-gradient text-on-primary font-bold py-4 rounded-xl kinetic-glow transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              Sign In
              <mat-icon>login</mat-icon>
            </button>
          </form>

          <div class="mt-10 pt-10 border-t border-white/5 text-center">
            <p class="text-on-surface-variant text-sm mb-4">New to the arena?</p>
            <a routerLink="/join" class="text-primary font-bold uppercase tracking-widest text-xs hover:underline">Apply for Membership</a>
          </div>
        </div>
      </div>
    </main>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Login {
  private fb = inject(FormBuilder);

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  onSubmit() {
    if (this.loginForm.valid) {
      console.log('Login submitted', this.loginForm.value);
    }
  }
}
