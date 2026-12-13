/**
 * pages/timeline-page/timeline-page.component.ts
 * Full vertical career timeline with staggered scroll reveals.
 */

import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { TimelineItem } from '../../models/portfolio.models';

@Component({
  selector: 'app-timeline-page',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  template: `
    <div class="page-header-gradient">
      <div class="section-container pt-16 pb-12">
        <div appScrollReveal>
          <p class="section-label mb-4">Career Journey</p>
          <h1 class="font-display text-5xl lg:text-6xl text-white mb-4">
            My <span class="gradient-text">Timeline</span>
          </h1>
          <p class="text-slate-400 font-body text-lg max-w-2xl">
            Key milestones, career transitions, and defining moments.
            <!-- PLACEHOLDER: Add your milestones in data.json -->
          </p>
        </div>
      </div>
    </div>

    <div class="section-container pb-20">
      @if (timeline().length === 0) {
        <div class="glass-card p-20 text-center">
          <div class="text-5xl mb-4">📅</div>
          <h3 class="font-display text-2xl text-white mb-3">Add your timeline</h3>
          <p class="text-slate-500 font-body max-w-md mx-auto">
            Fill in the <code class="text-blue-400 font-mono text-sm">timeline</code> array
            in <code class="text-blue-400 font-mono text-sm">src/assets/data/data.json</code>.
          </p>
        </div>
      }

      <!-- Timeline vertical layout -->
      <div class="relative max-w-3xl mx-auto">
        @for (item of timeline(); track item.title) {
          <details [open]="$first">
            <summary><span>{{ item.year }} · {{ item.type }}</span>{{ item.title }}</summary>
            <p class="text-slate-400 mt-3">{{ item.description }}</p>
          </details>
        }
      </div>
    </div>
  `,
  styles: [`
    details { border-left:1px solid var(--rule); padding:0 0 36px 25px; }
    details[open] { border-color:var(--accent); }
    summary { list-style:none; font:600 23px/1.3 'Source Serif 4',Georgia,serif; }
    summary::before { content:''; position:absolute; margin:5px 0 0 -31px; width:11px; height:11px; background:var(--muted); border-radius:50%; }
    details[open] summary::before { background:var(--accent); }
    span { display:block; color:var(--accent); font:14px 'IBM Plex Mono',monospace; margin-bottom:10px; }
  `]
})
export class TimelinePageComponent implements OnInit {
  private dataService = inject(DataService);
  timeline = signal<TimelineItem[]>([]);

  ngOnInit() {
    this.dataService.getData().subscribe(data => this.timeline.set(data.timeline));
  }

}
