import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { StudioServiceStore, StudioService, GalleryItem } from '../../core/studio.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  services: StudioService[] = [];
  gallery: GalleryItem[] = [];
  categories = ['All', 'Wedding', 'Pre-Wedding', 'Portrait', 'Events'];
  activeCategory = 'All';
  mobileMenuOpen = false;
  submitted = false;
  form = { name: '', email: '', phone: '', service: 'Wedding Photography', date: '', message: '' };

  constructor(private store: StudioServiceStore) {
    this.services = this.store.getServices();
    this.gallery = this.store.getGallery();
  }

  get filteredGallery(): GalleryItem[] {
    return this.activeCategory === 'All' ? this.gallery : this.gallery.filter(item => item.category === this.activeCategory);
  }

  submitContact(): void {
    if (!this.form.name.trim() || !this.form.email.trim()) return;
    this.store.addMessage({ ...this.form });
    this.submitted = true;
    this.form = { name: '', email: '', phone: '', service: 'Wedding Photography', date: '', message: '' };
  }
}
