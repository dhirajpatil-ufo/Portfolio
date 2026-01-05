import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioDataService, PortfolioItem } from '../services/portfolio-data.service';

@Component({
  selector: 'app-portfolio-grid',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="services" class="portfolio-grid-section py-5">
      <div class="container">
        <div class="row mb-5">
          <div class="col-12 text-center">
            <h2 class="display-5 fw-bold mb-3">Complete <span class="text-primary">Portfolio</span></h2>
            <p class="lead text-muted">Browse our diverse range of video editing projects</p>
          </div>
        </div>
        
        <!-- Filter buttons -->
        <div class="row mb-4">
          <div class="col-12">
            <div class="d-flex flex-wrap justify-content-center gap-2">
              <button class="btn btn-outline-primary" 
                      [class.active]="activeFilter === 'all'"
                      (click)="filterItems('all')">All</button>
              <button class="btn btn-outline-primary" 
                      [class.active]="activeFilter === 'Corporate'"
                      (click)="filterItems('Corporate')">Corporate</button>
              <button class="btn btn-outline-primary" 
                      [class.active]="activeFilter === 'Music'"
                      (click)="filterItems('Music')">Music</button>
              <button class="btn btn-outline-primary" 
                      [class.active]="activeFilter === 'Wedding'"
                      (click)="filterItems('Wedding')">Wedding</button>
              <button class="btn btn-outline-primary" 
                      [class.active]="activeFilter === 'Commercial'"
                      (click)="filterItems('Commercial')">Commercial</button>
              <button class="btn btn-outline-primary" 
                      [class.active]="activeFilter === 'Documentary'"
                      (click)="filterItems('Documentary')">Documentary</button>
            </div>
          </div>
        </div>
        
        <!-- Portfolio grid -->
        <div class="row g-4">
          <div class="col-lg-4 col-md-6" *ngFor="let item of filteredItems">
            <div class="portfolio-card card h-100">
              <div class="position-relative overflow-hidden">
                <img [src]="item.imageUrl" class="card-img-top" [alt]="item.title">
                <div class="portfolio-overlay">
                  <a href="#" class="btn btn-primary btn-sm">View Project</a>
                </div>
              </div>
              <div class="card-body">
                <span class="badge bg-primary mb-2">{{item.category}}</span>
                <h5 class="card-title">{{item.title}}</h5>
                <p class="card-text text-muted">{{item.description}}</p>
                <div class="d-flex justify-content-between align-items-center">
                  <small class="text-muted">
                    <i class="fas fa-user me-1"></i> {{item.client}}
                  </small>
                  <small class="text-muted">
                    <i class="fas fa-calendar me-1"></i> {{item.date}}
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Load more button -->
        <div class="row mt-5">
          <div class="col-12 text-center">
            <button class="btn btn-outline-primary btn-lg" (click)="loadMore()">
              <i class="fas fa-plus me-2"></i> Load More Projects
            </button>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .portfolio-grid-section {
      padding-top: 5rem;
      padding-bottom: 5rem;
    }
    
    .btn-outline-primary.active {
      background-color: #3a86ff;
      color: white;
      border-color: #3a86ff;
    }
    
    .portfolio-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(58, 134, 255, 0.8);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.3s ease;
    }
    
    .portfolio-card:hover .portfolio-overlay {
      opacity: 1;
    }
    
    @media (max-width: 768px) {
      .btn-outline-primary {
        margin-bottom: 0.5rem;
      }
    }
  `]
})
export class PortfolioGridComponent {
  portfolioItems: PortfolioItem[] = [];
  filteredItems: PortfolioItem[] = [];
  activeFilter = 'all';
  displayCount = 6;

  constructor(private portfolioDataService: PortfolioDataService) {
    this.portfolioItems = this.portfolioDataService.getPortfolioItems();
    this.filteredItems = this.portfolioItems.slice(0, this.displayCount);
  }

  filterItems(category: string) {
    this.activeFilter = category;

    if (category === 'all') {
      this.filteredItems = this.portfolioItems.slice(0, this.displayCount);
    } else {
      this.filteredItems = this.portfolioItems
        .filter(item => item.category === category)
        .slice(0, this.displayCount);
    }
  }

  loadMore() {
    this.displayCount += 3;
    this.filterItems(this.activeFilter);
  }
}
