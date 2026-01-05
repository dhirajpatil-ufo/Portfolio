import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="navbar navbar-expand-lg navbar-light bg-white fixed-top shadow-sm" [class.scrolled]="isScrolled">
      <div class="container">
        <a class="navbar-brand fw-bold" href="#">
          <span class="text-primary">Video</span>Edit Pro
        </a>
        
        <!-- Hamburger icon for mobile -->
        <div class="d-lg-none">
          <div class="hamburger-icon" [class.open]="isMenuOpen" (click)="toggleMenu()">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
        
        <!-- Desktop menu -->
        <div class="collapse navbar-collapse d-lg-flex justify-content-end" [class.show]="isMenuOpen">
          <ul class="navbar-nav">
            <li class="nav-item">
              <a class="nav-link active" href="#home" (click)="closeMenu()">Home</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#portfolio" (click)="closeMenu()">Portfolio</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#services" (click)="closeMenu()">Services</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#about" (click)="closeMenu()">About</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#contact" (click)="closeMenu()">Contact</a>
            </li>
            <li class="nav-item ms-lg-3">
              <a class="btn btn-primary" href="#contact" (click)="closeMenu()">Get Quote</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      padding-top: 1rem;
      padding-bottom: 1rem;
      transition: all 0.3s ease;
    }
    
    .navbar.scrolled {
      padding-top: 0.5rem;
      padding-bottom: 0.5rem;
      background-color: rgba(255, 255, 255, 0.95) !important;
      backdrop-filter: blur(10px);
    }
    
    .nav-link {
      font-weight: 500;
      margin: 0 0.5rem;
      position: relative;
    }
    
    .nav-link.active {
      color: #3a86ff !important;
    }
    
    .nav-link::after {
      content: '';
      position: absolute;
      width: 0;
      height: 2px;
      bottom: 0;
      left: 0;
      background-color: #3a86ff;
      transition: width 0.3s ease;
    }
    
    .nav-link:hover::after,
    .nav-link.active::after {
      width: 100%;
    }
    
    @media (max-width: 991px) {
      .navbar-collapse {
        background-color: white;
        padding: 1rem;
        border-radius: 10px;
        margin-top: 1rem;
        box-shadow: 0 10px 30px rgba(0,0,0,0.1);
      }
      
      .nav-item {
        margin: 0.5rem 0;
      }
    }
  `]
})
export class NavbarComponent {
  isMenuOpen = false;
  isScrolled = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }
}
