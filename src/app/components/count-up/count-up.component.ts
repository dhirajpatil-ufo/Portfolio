import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-count-up',
  standalone: true,
  imports: [CommonModule],
  template: `{{displayValue}}`,
  styles: []
})
export class CountUpComponent implements OnInit, OnDestroy {
  @Input() endValue: number = 0;
  @Input() duration: number = 2000; // milliseconds
  @Input() separator: string = ',';
  @Input() decimalPlaces: number = 0;

  displayValue: string = '0';
  private animationFrameId: number = 0;
  private startTime: number = 0;

  ngOnInit() {
    this.startCountUp();
  }

  ngOnDestroy() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }

  private startCountUp() {
    this.startTime = Date.now();
    this.animateCountUp();
  }

  private animateCountUp() {
    const currentTime = Date.now();
    const elapsed = currentTime - this.startTime;
    const progress = Math.min(elapsed / this.duration, 1);

    // Easing function for smoother animation
    const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);
    const easedProgress = easeOutQuart(progress);

    const currentValue = Math.floor(easedProgress * this.endValue);

    // Format the number with separator
    this.displayValue = currentValue.toLocaleString('en-US', {
      minimumFractionDigits: this.decimalPlaces,
      maximumFractionDigits: this.decimalPlaces
    });

    if (progress < 1) {
      this.animationFrameId = requestAnimationFrame(() => this.animateCountUp());
    } else {
      // Ensure we end exactly at the target value
      this.displayValue = this.endValue.toLocaleString('en-US', {
        minimumFractionDigits: this.decimalPlaces,
        maximumFractionDigits: this.decimalPlaces
      });
    }
  }
}
