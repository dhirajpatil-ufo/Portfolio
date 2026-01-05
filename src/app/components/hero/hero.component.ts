import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="home" class="hero-section d-flex align-items-center">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6">
            <h1 class="display-4 fw-bold mb-4">Professional <span class="text-primary">Video Editing</span> Services</h1>
            <p class="lead mb-4">Transform your raw footage into captivating stories. With over 5 years of experience, we deliver high-quality video editing for businesses, creators, and individuals.</p>
            <div class="d-flex flex-wrap gap-3">
              <a href="#portfolio" class="btn btn-primary btn-lg px-4">View Our Work</a>
              <a href="#contact" class="btn btn-outline-primary btn-lg px-4">Get Started</a>
            </div>
          </div>
          <div class="col-lg-6 mt-5 mt-lg-0">
            <div class="hero-image position-relative">
              <div class="floating-element floating-1">
                <i class="fas fa-play-circle fa-3x text-primary"></i>
              </div>
              <div class="floating-element floating-2">
                <i class="fas fa-film fa-2x text-secondary"></i>
              </div>
              <div class="floating-element floating-3">
                <i class="fas fa-clapperboard fa-2x text-warning"></i>
              </div>
              <img src="https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                   alt="Video Editing Setup" 
                   class="img-fluid rounded-3 shadow-lg">
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero-section {
      min-height: 100vh;
      padding-top: 80px;
      background: linear-gradient(135deg, #f5f7fa 0%, #e4edf5 100%);
    }
    
    .hero-image {
      position: relative;
    }
    
    .floating-element {
      position: absolute;
      background: white;
      border-radius: 50%;
      width: 70px;
      height: 70px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 5px 20px rgba(0,0,0,0.1);
      animation: float 6s ease-in-out infinite;
    }
    
    .floating-1 {
      top: -20px;
      right: -20px;
      animation-delay: 0s;
    }
    
    .floating-2 {
      bottom: 30px;
      left: -30px;
      animation-delay: 2s;
    }
    
    .floating-3 {
      bottom: -20px;
      right: 30px;
      animation-delay: 4s;
    }
    
    @keyframes float {
      0%, 100% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-20px);
      }
    }
    
    @media (max-width: 768px) {
      .hero-section {
        text-align: center;
        padding-top: 100px;
        padding-bottom: 50px;
      }
      
      .floating-element {
        width: 50px;
        height: 50px;
      }
      
      .floating-1, .floating-2, .floating-3 {
        display: none;
      }
    }
  `]
})
export class HeroComponent { }
