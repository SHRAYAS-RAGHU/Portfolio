import { AsyncPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DataService } from '../../services/data.service';

@Component({
  standalone: true,
  imports: [AsyncPipe, RouterLink],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss'
})
export class LandingComponent {
  readonly portfolio = inject(DataService).getData();
  readonly parallel = signal(true);
  readonly run = signal(0);
  readonly stage = signal(0);
  readonly stages = ['Detection', 'Diagnosis', 'Fix', 'Recovery'];
  readonly copyStatus = signal('Copy email');

  replay(parallel: boolean) {
    this.parallel.set(parallel);
    this.run.update(value => value + 1);
  }

  async copyEmail(email: string) {
    try {
      await navigator.clipboard.writeText(email);
      this.copyStatus.set('Email copied');
    } catch {
      this.copyStatus.set(email);
    }
  }
}
