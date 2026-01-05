import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="footer bg-dark text-white py-5">
      <div class="container">
        <div class="row">
          <div class="col-lg-4 mb-4 mb-lg-0">
            <h3 class="fw-bold mb-3">
              <span class="text-primary">Video</span>Edit Pro
            </h3>
            <p class="text-white text-opacity-75">
              Professional video editing services for businesses, creators, and individuals. 
              We transform your vision into compelling visual stories.
            </p>
            <div class="social-icons mt-4">
              <a href="#" class="text-white me-3"><i class="fab fa-facebook fa-lg"></i></a>
              <a href="#" class="text-white me-3"><i class="fab fa-twitter fa-lg"></i></a>
              <a href="#" class="text-white me-3"><i class="fab fa-instagram fa-lg"></i></a>
              <a href="#" class="text-white me-3"><i class="fab fa-linkedin fa-lg"></i></a>
              <a href="#" class="text-white"><i class="fab fa-youtube fa-lg"></i></a>
            </div>
          </div>
          
          <div class="col-lg-2 col-md-4 mb-4 mb-md-0">
            <h5 class="mb-3">Quick Links</h5>
            <ul class="list-unstyled">
              <li class="mb-2"><a href="#home" class="text-white text-opacity-75 text-decoration-none">Home</a></li>
              <li class="mb-2"><a href="#portfolio" class="text-white text-opacity-75 text-decoration-none">Portfolio</a></li>
              <li class="mb-2"><a href="#services" class="text-white text-opacity-75 text-decoration-none">Services</a></li>
              <li class="mb-2"><a href="#about" class="text-white text-opacity-75 text-decoration-none">About Us</a></li>
              <li class="mb-2"><a href="#contact" class="text-white text-opacity-75 text-decoration-none">Contact</a></li>
            </ul>
          </div>
          
          <div class="col-lg-3 col-md-4 mb-4 mb-md-0">
            <h5 class="mb-3">Services</h5>
            <ul class="list-unstyled">
              <li class="mb-2"><a href="#" class="text-white text-opacity-75 text-decoration-none">Video Editing</a></li>
              <li class="mb-2"><a href="#" class="text-white text-opacity-75 text-decoration-none">Color Grading</a></li>
              <li class="mb-2"><a href="#" class="text-white text-opacity-75 text-decoration-none">Motion Graphics</a></li>
              <li class="mb-2"><a href="#" class="text-white text-opacity-75 text-decoration-none">Sound Design</a></li>
              <li class="mb-2"><a href="#" class="text-white text-opacity-75 text-decoration-none">Video SEO</a></li>
            </ul>
          </div>
          
          <div class="col-lg-3 col-md-4">
            <h5 class="mb-3" id="contact">Contact Us</h5>
            <ul class="list-unstyled">
              <li class="mb-2">
                <i class="fas fa-map-marker-alt me-2 text-primary"></i>
                <span class="text-white text-opacity-75">123 Creative St, Studio City</span>
              </li>
              <li class="mb-2">
                <i class="fas fa-phone me-2 text-primary"></i>
                <span class="text-white text-opacity-75">+1 (555) 123-4567</span>
              </li>
              <li class="mb-2">
                <i class="fas fa-envelope me-2 text-primary"></i>
                <span class="text-white text-opacity-75">info&#64;videoeditpro.com</span>
              </li>
              <li class="mb-2">
                <i class="fas fa-clock me-2 text-primary"></i>
                <span class="text-white text-opacity-75">Mon-Fri: 9AM-6PM</span>
              </li>
            </ul>
          </div>
        </div>
        
        <hr class="my-4 bg-white bg-opacity-25">
        
        <div class="row">
          <div class="col-md-6">
            <p class="mb-0 text-white text-opacity-75">
              &copy; {{currentYear}} VideoEdit Pro. All rights reserved.
            </p>
          </div>
          <div class="col-md-6 text-md-end">
            <p class="mb-0 text-white text-opacity-75">
              Designed with <i class="fas fa-heart text-danger"></i> for video creators
            </p>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background-color: #1a1a2e;
    }
    
    .social-icons a {
      transition: color 0.3s ease;
    }
    
    .social-icons a:hover {
      color: #3a86ff !important;
    }
    
    .list-unstyled li a {
      transition: color 0.3s ease, padding-left 0.3s ease;
    }
    
    .list-unstyled li a:hover {
      color: #3a86ff !important;
      padding-left: 5px;
    }
  `]
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
