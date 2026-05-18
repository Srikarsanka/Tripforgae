import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css'
})
export class LandingComponent {
  mouseX = 0;
  mouseY = 0;

  onMouseMove(event: MouseEvent) {
    this.mouseX = (event.clientX / window.innerWidth - 0.5) * 100;
    this.mouseY = (event.clientY / window.innerHeight - 0.5) * 100;
  }

  getParallaxTransform(factor: number): string {
    return `translate(${this.mouseX * factor}px, ${this.mouseY * factor}px)`;
  }

  isMenuOpen = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  scrollToSection(sectionId: string) {
    let targetId = sectionId;
    if (sectionId === 'hero') targetId = 'main';
    if (sectionId === 'features') targetId = 'trip';
    if (sectionId === 'how-it-works') targetId = 'howitworks';
    
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
