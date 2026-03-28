import {ChangeDetectionStrategy, Component, ElementRef, viewChild, AfterViewInit} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {animate, stagger} from 'motion';

@Component({
  selector: 'app-home',
  imports: [RouterLink, MatIconModule],
  template: `
    <main class="relative min-h-screen overflow-hidden">
      <!-- Hero Section -->
      <section class="relative pt-40 pb-20 md:pt-60 md:pb-40 px-6 overflow-hidden">
        <!-- Background Elements -->
        <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] opacity-20"></div>
          <div class="absolute top-40 left-1/4 w-[400px] h-[400px] bg-primary-container/10 rounded-full blur-[100px] opacity-10 animate-pulse"></div>
        </div>

        <div class="max-w-7xl mx-auto text-center relative z-10">
          <div #heroContent class="flex flex-col items-center">
            <div class="animate-item inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 mb-8">
              <span class="w-2 h-2 rounded-full bg-primary animate-ping"></span>
              <span class="text-xs font-bold uppercase tracking-widest text-primary">Now Open: Elite Performance Lab</span>
            </div>
            
            <h1 class="animate-item text-6xl md:text-9xl font-black tracking-tighter uppercase italic leading-[0.9] mb-8 max-w-5xl">
              Unleash Your <span class="text-primary">Inner Elite</span>
            </h1>
            
            <p class="animate-item text-on-surface-variant text-lg md:text-xl max-w-2xl mb-12 leading-relaxed">
              Experience the pinnacle of athletic development. Science-backed training, pro-grade equipment, and a community of high-performers.
            </p>
            
            <div class="animate-item flex flex-col sm:flex-row gap-6">
              <a routerLink="/join" class="primary-gradient text-on-primary text-lg font-bold px-10 py-4 rounded-full kinetic-glow transition-all flex items-center gap-2">
                Start Your Journey
                <mat-icon>arrow_forward</mat-icon>
              </a>
              <a href="#programs" class="bg-surface-container-high text-on-surface text-lg font-bold px-10 py-4 rounded-full border border-white/5 hover:border-primary/30 transition-all flex items-center gap-2">
                Explore Programs
              </a>
            </div>
          </div>
        </div>

        <!-- Hero Image/Visual -->
        <div class="max-w-7xl mx-auto mt-20 relative px-6">
          <div class="relative rounded-3xl overflow-hidden border border-white/10 shadow-kinetic aspect-video md:aspect-[21/9]">
            <img 
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
              alt="Elite Training Facility" 
              class="w-full h-full object-cover"
              referrerpolicy="no-referrer"
            >
            <div class="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
            
            <!-- Stats Overlay -->
            <div class="absolute bottom-10 left-10 right-10 grid grid-cols-2 md:grid-cols-4 gap-8">
              <div class="glass-nav p-6 rounded-2xl border border-white/5">
                <div class="text-3xl font-black text-primary mb-1 tracking-tighter">15K+</div>
                <div class="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Sq Ft Facility</div>
              </div>
              <div class="glass-nav p-6 rounded-2xl border border-white/5">
                <div class="text-3xl font-black text-primary mb-1 tracking-tighter">50+</div>
                <div class="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Elite Coaches</div>
              </div>
              <div class="glass-nav p-6 rounded-2xl border border-white/5">
                <div class="text-3xl font-black text-primary mb-1 tracking-tighter">24/7</div>
                <div class="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Athlete Access</div>
              </div>
              <div class="glass-nav p-6 rounded-2xl border border-white/5">
                <div class="text-3xl font-black text-primary mb-1 tracking-tighter">100%</div>
                <div class="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Science Backed</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section id="programs" class="py-40 px-6 bg-surface-container-lowest">
        <div class="max-w-7xl mx-auto">
          <div class="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
            <div class="max-w-2xl">
              <h2 class="text-4xl md:text-6xl font-black tracking-tighter uppercase italic mb-6">
                Engineered for <span class="text-primary">Performance</span>
              </h2>
              <p class="text-on-surface-variant text-lg">
                Our facility is more than a gym. It's a laboratory where human potential is tested, refined, and maximized.
              </p>
            </div>
            <a routerLink="/programs" class="text-primary font-bold uppercase tracking-widest text-sm flex items-center gap-2 hover:gap-4 transition-all">
              View All Programs
              <mat-icon>arrow_forward</mat-icon>
            </a>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="group bg-surface-container p-10 rounded-3xl border border-white/5 hover:border-primary/20 transition-all">
              <div class="w-16 h-16 bg-surface-container-high rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <mat-icon class="text-primary text-3xl">fitness_center</mat-icon>
              </div>
              <h3 class="text-2xl font-bold uppercase italic mb-4">Strength & Power</h3>
              <p class="text-on-surface-variant mb-8 leading-relaxed">
                Advanced periodization and explosive training protocols designed to build functional strength and raw power.
              </p>
              <ul class="space-y-3 mb-10">
                <li class="flex items-center gap-2 text-sm text-on-surface">
                  <mat-icon class="text-primary text-xs">check_circle</mat-icon>
                  Olympic Lifting Platforms
                </li>
                <li class="flex items-center gap-2 text-sm text-on-surface">
                  <mat-icon class="text-primary text-xs">check_circle</mat-icon>
                  Velocity Based Training
                </li>
              </ul>
            </div>

            <div class="group bg-surface-container p-10 rounded-3xl border border-white/5 hover:border-primary/20 transition-all">
              <div class="w-16 h-16 bg-surface-container-high rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <mat-icon class="text-primary text-3xl">speed</mat-icon>
              </div>
              <h3 class="text-2xl font-bold uppercase italic mb-4">Speed & Agility</h3>
              <p class="text-on-surface-variant mb-8 leading-relaxed">
                Biomechanical analysis and sprint mechanics to improve acceleration, top-end speed, and change of direction.
              </p>
              <ul class="space-y-3 mb-10">
                <li class="flex items-center gap-2 text-sm text-on-surface">
                  <mat-icon class="text-primary text-xs">check_circle</mat-icon>
                  Indoor Sprint Track
                </li>
                <li class="flex items-center gap-2 text-sm text-on-surface">
                  <mat-icon class="text-primary text-xs">check_circle</mat-icon>
                  Force Plate Analysis
                </li>
              </ul>
            </div>

            <div class="group bg-surface-container p-10 rounded-3xl border border-white/5 hover:border-primary/20 transition-all">
              <div class="w-16 h-16 bg-surface-container-high rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <mat-icon class="text-primary text-3xl">self_improvement</mat-icon>
              </div>
              <h3 class="text-2xl font-bold uppercase italic mb-4">Recovery & Flow</h3>
              <p class="text-on-surface-variant mb-8 leading-relaxed">
                Regenerative protocols including cryotherapy, compression, and mobility work to keep you performing at your peak.
              </p>
              <ul class="space-y-3 mb-10">
                <li class="flex items-center gap-2 text-sm text-on-surface">
                  <mat-icon class="text-primary text-xs">check_circle</mat-icon>
                  Cryotherapy Chamber
                </li>
                <li class="flex items-center gap-2 text-sm text-on-surface">
                  <mat-icon class="text-primary text-xs">check_circle</mat-icon>
                  Infrared Saunas
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="py-40 px-6 relative overflow-hidden">
        <div class="absolute inset-0 primary-gradient opacity-10"></div>
        <div class="max-w-5xl mx-auto text-center relative z-10">
          <h2 class="text-5xl md:text-8xl font-black tracking-tighter uppercase italic mb-10">
            Ready to <span class="text-primary">Evolve?</span>
          </h2>
          <p class="text-on-surface-variant text-xl mb-12 max-w-2xl mx-auto">
            Join the elite ranks. Limited memberships available for athletes who are serious about their craft.
          </p>
          <a routerLink="/join" class="primary-gradient text-on-primary text-xl font-bold px-12 py-5 rounded-full kinetic-glow transition-all inline-flex items-center gap-3">
            Apply for Membership
            <mat-icon>bolt</mat-icon>
          </a>
        </div>
      </section>
    </main>
  `,
  styles: [`
    :host {
      display: block;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home implements AfterViewInit {
  private heroContent = viewChild<ElementRef>('heroContent');

  ngAfterViewInit() {
    const content = this.heroContent();
    if (content) {
      const items = content.nativeElement.querySelectorAll('.animate-item');
      animate(
        items,
        { opacity: [0, 1], y: [40, 0] },
        { 
          delay: stagger(0.15),
          duration: 1.2,
          ease: [0.22, 1, 0.36, 1]
        }
      );
    }
  }
}
