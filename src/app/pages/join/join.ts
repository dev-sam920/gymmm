import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {ReactiveFormsModule, FormBuilder, Validators} from '@angular/forms';

@Component({
  selector: 'app-join',
  imports: [RouterLink, MatIconModule, ReactiveFormsModule],
  template: `
    <main class="min-h-screen pt-40 pb-20 px-6 flex items-center justify-center relative overflow-hidden">
      <!-- Background Elements -->
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] opacity-10"></div>
      </div>

      <div class="w-full max-w-2xl">
        <div class="bg-surface-container p-10 rounded-3xl border border-white/5 shadow-kinetic relative z-10">
          <div class="text-center mb-10">
            <a routerLink="/" class="inline-flex items-center gap-2 mb-8 group">
              <div class="w-10 h-10 primary-gradient rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                <mat-icon class="text-on-primary">bolt</mat-icon>
              </div>
              <span class="text-xl font-bold tracking-tighter uppercase italic">FitCore Arena</span>
            </a>
            <h1 class="text-3xl font-black tracking-tighter uppercase italic mb-2">Join the Elite</h1>
            <p class="text-on-surface-variant text-sm">Apply for membership and start your transformation.</p>
          </div>

          <form [formGroup]="joinForm" (ngSubmit)="onSubmit()" class="space-y-8">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label for="first-name" class="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">First Name</label>
                <input 
                  id="first-name"
                  type="text" 
                  formControlName="firstName"
                  placeholder="John" 
                  class="w-full bg-surface-container-high border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                >
              </div>
              <div>
                <label for="last-name" class="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Last Name</label>
                <input 
                  id="last-name"
                  type="text" 
                  formControlName="lastName"
                  placeholder="Doe" 
                  class="w-full bg-surface-container-high border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                >
              </div>
            </div>

            <div>
              <label for="join-email" class="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Email Address</label>
              <input 
                id="join-email"
                type="email" 
                formControlName="email"
                placeholder="athlete@fitcore.com" 
                class="w-full bg-surface-container-high border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
              >
            </div>

            <div>
              <label for="training-goal" class="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Primary Training Goal</label>
              <select 
                id="training-goal"
                formControlName="goal"
                class="w-full bg-surface-container-high border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors appearance-none"
              >
                <option value="strength">Strength & Power</option>
                <option value="speed">Speed & Agility</option>
                <option value="recovery">Recovery & Mobility</option>
                <option value="general">General Performance</option>
              </select>
            </div>

            <div class="flex items-start gap-3">
              <input id="accept-terms" type="checkbox" formControlName="terms" class="mt-1 w-4 h-4 rounded border-white/10 bg-surface-container-high text-primary focus:ring-primary">
              <label for="accept-terms" class="text-xs text-on-surface-variant leading-relaxed">
                I agree to the Terms of Service and Privacy Policy. I understand that membership is subject to approval.
              </label>
            </div>

            <button 
              type="submit" 
              [disabled]="joinForm.invalid"
              class="w-full primary-gradient text-on-primary font-bold py-4 rounded-xl kinetic-glow transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              Submit Application
              <mat-icon>bolt</mat-icon>
            </button>
          </form>

          <div class="mt-10 pt-10 border-t border-white/5 text-center">
            <p class="text-on-surface-variant text-sm mb-4">Already a member?</p>
            <a routerLink="/login" class="text-primary font-bold uppercase tracking-widest text-xs hover:underline">Log In to Dashboard</a>
          </div>
        </div>
      </div>
    </main>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Join {
  private fb = inject(FormBuilder);

  joinForm = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    goal: ['strength', Validators.required],
    terms: [false, Validators.requiredTrue],
  });

  onSubmit() {
    if (this.joinForm.valid) {
      console.log('Join submitted', this.joinForm.value);
    }
  }
}
