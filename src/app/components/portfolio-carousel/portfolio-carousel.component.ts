import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioDataService, PortfolioItem } from '../services/portfolio-data.service';

@Component({
  selector: 'app-portfolio-carousel',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="portfolio" class="portfolio-section py-5 bg-light">
      <div class="container">
        <div class="row mb-5">
          <div class="col-12 text-center">
            <h2 class="display-5 fw-bold mb-3">Featured <span class="text-primary">Projects</span></h2>
            <p class="lead text-muted">A showcase of our recent video editing work</p>
          </div>
        </div>
        
        <div class="row">
          <div class="col-12">
            <div #swiperContainer class="swiper-container">
              <div class="swiper-wrapper">
                <div class="swiper-slide" *ngFor="let item of portfolioItems">
                  <div class="portfolio-card card h-100">
                    <img [src]="item.imageUrl" class="card-img-top" [alt]="item.title">
                    <div class="card-body">
                      <span class="badge bg-primary mb-2">{{item.category}}</span>
                      <h5 class="card-title">{{item.title}}</h5>
                      <p class="card-text text-muted">{{item.description}}</p>
                      <div class="d-flex justify-content-between align-items-center">
                        <small class="text-muted">{{item.client}} • {{item.date}}</small>
                        <a href="#" class="btn btn-sm btn-outline-primary">View Details</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <!-- Navigation buttons -->
              <div class="swiper-button-next"></div>
              <div class="swiper-button-prev"></div>
              
              <!-- Pagination -->
              <div class="swiper-pagination"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .portfolio-section {
      padding-top: 5rem;
      padding-bottom: 5rem;
    }
    
    .swiper-container {
      padding: 20px 10px;
      position: relative;
    }
    
    .swiper-slide {
      height: auto;
    }
    
    .swiper-button-next, .swiper-button-prev {
      color: #3a86ff;
      background-color: white;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    }
    
    .swiper-button-next:after, .swiper-button-prev:after {
      font-size: 1.2rem;
    }
    
    .swiper-pagination-bullet-active {
      background-color: #3a86ff;
    }
    
    @media (max-width: 768px) {
      .swiper-button-next, .swiper-button-prev {
        display: none;
      }
    }
  `]
})
export class PortfolioCarouselComponent implements AfterViewInit {
  @ViewChild('swiperContainer') swiperContainer!: ElementRef;
  portfolioItems: PortfolioItem[] = [];
  
  constructor(private portfolioDataService: PortfolioDataService) {
    this.portfolioItems = this.portfolioDataService.getFeaturedItems();
  }
  
  ngAfterViewInit() {
    // Initialize Swiper after view is initialized
    this.initSwiper();
  }
  
  private initSwiper() {
    // Using any to bypass TypeScript checking for Swiper
    const Swiper = (window as any).Swiper;
    
    if (Swiper) {
      new Swiper(this.swiperContainer.nativeElement, {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
        breakpoints: {
          640: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          992: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
        }
      });
    }
  }
}
