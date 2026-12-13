import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { SystemDesign } from '../../models/portfolio.models';

@Component({
  selector: 'app-system-design-page',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  template: `
    <!-- Page header -->
    <div class="page-header-gradient">
      <div class="section-container pt-16 pb-8">
        <div appScrollReveal>
          <p class="section-label mb-4">Architecture</p>
          <h1 class="font-display text-5xl lg:text-6xl text-white mb-4">
            System <span class="gradient-text">Design</span>
          </h1>
          <p class="text-slate-400 font-body text-lg max-w-2xl">
            The reasoning behind the architecture: constraints, trade-offs and the decisions that shaped each system.
          </p>
        </div>

        <!-- Confidentiality note -->
        <div appScrollReveal [delay]="100" class="note-banner mt-8">

          <p class="text-slate-400 font-body text-sm leading-relaxed">
            These systems were built for a financial institution, so architecture diagrams and
            internal details are intentionally omitted. I'm happy to walk through the designs in an interview.
          </p>
        </div>
      </div>
    </div>

    <div class="section-container pb-20">

      <!-- Empty state -->
      <div *ngIf="designs().length === 0" class="glass-card p-20 text-center">
        <div class="text-5xl mb-4">&#127959;</div>
        <h3 class="font-display text-2xl text-white mb-3">Add your system designs</h3>
        <p class="text-slate-500 font-body max-w-md mx-auto">
          Fill in the <code class="text-blue-400 font-mono text-sm">systemDesigns</code> array
          in <code class="text-blue-400 font-mono text-sm">src/assets/data/data.json</code>.
        </p>
      </div>

      <div class="space-y-10">
        <div *ngFor="let design of designs(); let i = index" appScrollReveal [delay]="i * 80">
          <div class="design-card" [id]="design.id">

            <!-- Header -->
            <div class="flex items-center gap-3 mb-3">
              <span class="design-index">{{ i + 1 < 10 ? '0' + (i + 1) : i + 1 }}</span>
              <h2 class="font-display text-2xl text-white">{{ design.title }}</h2>
            </div>

            <!-- Context -->
            <div class="context-block mb-6">
              <span class="context-label">Context &amp; Constraints</span>
              <p class="text-slate-400 font-body text-base leading-relaxed mt-2 max-w-3xl">
                {{ design.context }}
              </p>
            </div>

            <!-- Tags -->
            <div class="flex flex-wrap gap-2 mb-8">
              <span *ngFor="let tag of design.tags" class="tag-chip text-[11px]">{{ tag }}</span>
            </div>

            <div class="layout">
              <aside>
                <p class="section-label">Design choices</p>
                @if (comparisons[design.id]; as comparison) {
                  <div class="comparison">
                    <span>{{ comparison[0].label }}</span>
                    <span>{{ comparison[1].label }}</span>
                  </div>
                  <input type="range" min="0" max="1" step="1" value="1"
                    aria-label="Compare earlier and revised approach" #slider
                    (input)="choice[design.id] = slider.valueAsNumber">
                  <div class="flow" aria-live="polite">
                    @for (node of comparison[choice[design.id] ?? 1].steps; track node) {
                      <span>{{ node }}</span>
                    }
                  </div>
                }
                <div class="topics">
                  @for (decision of design.decisions; track decision.question; let j = $index) {
                    <button [attr.aria-pressed]="(selected[design.id] ?? 0) === j"
                      (click)="selected[design.id] = j">{{ topics[design.id]?.[j] || decision.question }}</button>
                  }
                </div>
              </aside>
              <div>
                <p class="section-label mb-3">Key Decisions</p>
                @for (decision of design.decisions; track decision.question; let j = $index) {
                  <article>
                    <h3>
                      <button [attr.aria-expanded]="(selected[design.id] ?? 0) === j"
                        (click)="selected[design.id] = j">{{ decision.question }}</button>
                    </h3>
                    @if ((selected[design.id] ?? 0) === j) {
                      <p class="text-slate-400 mt-3" aria-live="polite">{{ decision.answer }}</p>
                    }
                  </article>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .note-banner { border-left:2px solid var(--accent); padding-left:18px; max-width:75ch; }
    .design-card { padding:36px 0; border-top:1px solid var(--rule); }
    .design-index,.context-label { color:var(--accent); }
    .layout { display:grid; grid-template-columns:2fr 3fr; gap:36px; }
    aside { position:sticky; top:95px; align-self:start; padding:20px; background:var(--surface); }
    .comparison { display:flex; justify-content:space-between; gap:10px; font-size:14px; margin-top:16px; }
    input { width:100%; accent-color:var(--accent); cursor:pointer; }
    .flow { display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-top:12px; color:var(--accent); }
    .flow span + span::before { content:'→'; margin-right:8px; }
    .topics { margin:24px 0 0 6px; border-left:1px solid var(--rule); }
    .topics button { display:block; padding:6px 0; text-align:left; }
    .topics button::before { content:''; display:inline-block; margin:0 14px 0 -5px; width:9px; height:9px; border-radius:50%; background:currentColor; }
    button[aria-pressed=true],button[aria-expanded=true] { color:var(--accent); }
    article { padding:18px 0; border-top:1px solid var(--rule); }
    h3 button { font-size:22px; text-align:left; }
    @media(max-width:780px) { .layout { grid-template-columns:1fr; } aside { position:static; } }
  `]
})
export class SystemDesignPageComponent implements OnInit {
  private dataService = inject(DataService);
  designs = signal<SystemDesign[]>([]);

  selected: Partial<Record<string, number>> = {};
  choice: Partial<Record<string, number>> = {};
  topics: Partial<Record<string, string[]>> = {
    sd_001: ['Kafka → SFMC', 'FusionDB', 'Async MDC Executor'],
    sd_002: ['Netflix Eureka', 'APIM routing'],
    sd_003: ['Worker pool', 'Caching']
  };
  comparisons: Partial<Record<string, {label:string; steps:string[]}[]>> = {
    sd_001: [
      { label: 'Earlier', steps: ['Email request', 'Cheetah'] },
      { label: 'Revised', steps: ['Email event', 'Kafka', 'SFMC'] }
    ],
    sd_002: [
      { label: 'Earlier', steps: ['APIM', 'Manual routing table', 'Service'] },
      { label: 'Revised', steps: ['APIM', 'Eureka lookup', 'Service'] }
    ],
    sd_003: [
      { label: '~6 min', steps: ['Sequential requests', 'Dashboard'] },
      { label: 'Under 750 ms', steps: ['Concurrent requests', 'Worker pool', 'Dashboard'] }
    ]
  };

  ngOnInit() {
    this.dataService.getData().subscribe(data => this.designs.set(data.systemDesigns));
  }
}
