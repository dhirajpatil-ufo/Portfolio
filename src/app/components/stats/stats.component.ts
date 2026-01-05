import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CountUpComponent } from '../count-up/count-up.component';
import { PortfolioDataService, StatItem } from '../services/portfolio-data.service';

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [CommonModule, CountUpComponent],
  template: `
    <section class="stats-section py-5 bg-primary text-white">
      <div class="container">
        <div class="row text-center">
          <div class="col-12 mb-5">
            <h2 class="display-5 fw-bold">Our <span class="text-warning">Achievements</span></h2>
            <p class="lead">Numbers that showcase our dedication and expertise</p>
          </div>
        </div>
        
        <div class="row">
          <div class="col-md-3 col-sm-6 mb-4" *ngFor="let stat of stats">
            <div class="stat-card text-center p-4 rounded-3 bg-white bg-opacity-10 h-100">
              <div class="stat-icon mb-3">
                <i [class]="'fas ' + stat.icon + ' fa-3x'"></i>
              </div>
              <h3 class="stats-counter fw-bold text-warning mb-2">
                <app-count-up 
                  [endValue]="stat.count" 
                  [duration]="2500"
                  [separator]="','"
                  [decimalPlaces]="0">
                </app-count-up>
                <span *ngIf="stat.id === 3" class="fs-6">+</span>
              </h3>
              <h5 class="mb-2">{{stat.title}}</h5>
              <p class="text-white text-opacity-75 mb-0">{{stat.description}}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .stats-section {
      background: linear-gradient(135deg, #3a86ff 0%, #8338ec 100%);
    }
    
    .stat-card {
      transition: transform 0.3s ease, background-color 0.3s ease;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .stat-card:hover {
      transform: translateY(-10px);
      background-color: rgba(255, 255, 255, 0.15) !important;
    }
    
    .stat-icon {
      width: 80px;
      height: 80px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto;
      background-color: rgba(255, 255, 255, 0.1);
      border-radius: 50%;
    }
    
    @media (max-width: 768px) {
      .stat-card {
        margin-bottom: 1.5rem;
      }
    }
  `]
})
export class StatsComponent implements OnInit, OnDestroy {
  stats: StatItem[] = [];

  private intervalIds: any[] = [];

  constructor(private portfolioDataService: PortfolioDataService) { }

  ngOnInit() {
    this.stats = this.portfolioDataService.getStats();

    // For the "In Progress" counter, we'll simulate a live updating count
    this.simulateLiveCount();
  }

  simulateLiveCount() {
    // Find the "In Progress" stat
    const inProgressStat = this.stats.find(stat => stat.title === 'In Progress');

    if (inProgressStat) {
      // Clear any existing interval
      this.intervalIds.forEach(id => clearInterval(id));
      this.intervalIds = [];

      // Simulate count updates every few seconds
      const intervalId = setInterval(() => {
        const randomChange = Math.random() > 0.7 ? 1 : Math.random() > 0.3 ? 0 : -1;
        const newCount = inProgressStat.count + randomChange;

        // Keep count between 8 and 15 for realism
        if (newCount >= 8 && newCount <= 15) {
          inProgressStat.count = newCount;
        }
      }, 5000);

      this.intervalIds.push(intervalId);
    }
  }

  ngOnDestroy() {
    // Clean up intervals
    this.intervalIds.forEach(id => clearInterval(id));
  }
}
