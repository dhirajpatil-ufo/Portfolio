import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { PortfolioCarouselComponent } from './components/portfolio-carousel/portfolio-carousel.component';
import { StatsComponent } from './components/stats/stats.component';
import { PortfolioGridComponent } from './components/portfolio-grid/portfolio-grid.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    NavbarComponent,
    HeroComponent,
    PortfolioCarouselComponent,
    StatsComponent,
    PortfolioGridComponent,
    FooterComponent
  ],
  template: `
    <app-navbar></app-navbar>
    <app-hero></app-hero>
    <app-portfolio-carousel></app-portfolio-carousel>
    <app-stats></app-stats>
    <app-portfolio-grid></app-portfolio-grid>
    <app-footer></app-footer>
    <router-outlet></router-outlet>
  `,
  styles: []
})
export class AppComponent {
  title = 'video-editing-portfolio';
}
