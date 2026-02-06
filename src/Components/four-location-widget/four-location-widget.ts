import { Component, OnDestroy, OnInit, ViewEncapsulation, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';

@Component({
  selector: 'app-four-location-widget',
  standalone: true,
  imports: [CommonModule], // مهم جداً لاستخدام [class.fl-show]
  templateUrl: './four-location-widget.html',
  styleUrl: './four-location-widget.css',
  encapsulation: ViewEncapsulation.Emulated
})
export class FourLocationWidget implements OnInit, OnDestroy {
  isLabelVisible = false;
  hasSeenLabel = false;
  private autoHideTimer: any = null;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.checkUserStatus();
    }
  }

  private checkUserStatus(): void {
    const seen = localStorage.getItem('fourLocationLabelSeen');
    this.hasSeenLabel = seen === 'true';

    if (!this.hasSeenLabel) {
      setTimeout(() => {
        this.isLabelVisible = true;
        // إخفاء تلقائي بعد 10 ثواني
        this.autoHideTimer = setTimeout(() => this.hideLabel(), 10000);
      }, 2000);
    }
  }

  hideLabel(): void {
    this.isLabelVisible = false;
    this.hasSeenLabel = true;
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('fourLocationLabelSeen', 'true');
    }
    this.clearTimers();
  }

  onButtonHover(): void { if (this.isLabelVisible) this.hideLabel(); }
  onButtonClick(): void { this.hideLabel(); }
  onCloseClick(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.hideLabel();
  }

  ngOnDestroy(): void { this.clearTimers(); }

  private clearTimers(): void {
    if (this.autoHideTimer) {
      clearTimeout(this.autoHideTimer);
      this.autoHideTimer = null;
    }
  }
}
