import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { StudioServiceStore, StudioService, GalleryItem, BookingMessage } from '../../core/studio.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent {
  tab = 'overview';
  services: StudioService[] = [];
  gallery: GalleryItem[] = [];
  messages: BookingMessage[] = [];
  newService: Omit<StudioService, 'id'> = { title: '', description: '', price: '', icon: 'bi-camera' };
  newPhoto: Omit<GalleryItem, 'id'> = { title: '', category: 'Wedding', image: '' };
  notice = '';

  constructor(private store: StudioServiceStore, private router: Router) { this.refresh(); }
  refresh(): void {
    this.services = this.store.getServices();
    this.gallery = this.store.getGallery();
    this.messages = this.store.getMessages();
  }
  get unreadCount(): number { return this.messages.length; }
  setTab(tab: string): void { this.tab = tab; this.notice = ''; }
  addService(): void {
    if (!this.newService.title.trim()) return;
    this.services = [...this.services, { ...this.newService, id: Date.now() }];
    this.store.saveServices(this.services);
    this.newService = { title: '', description: '', price: '', icon: 'bi-camera' };
    this.notice = 'Service added successfully.';
  }
  removeService(id: number): void {
    this.services = this.services.filter(item => item.id !== id);
    this.store.saveServices(this.services); this.notice = 'Service deleted.';
  }
  addPhoto(): void {
    if (!this.newPhoto.title.trim() || !this.newPhoto.image.trim()) return;
    this.gallery = [...this.gallery, { ...this.newPhoto, id: Date.now() }];
    this.store.saveGallery(this.gallery);
    this.newPhoto = { title: '', category: 'Wedding', image: '' };
    this.notice = 'Photo added to portfolio.';
  }
  removePhoto(id: number): void {
    this.gallery = this.gallery.filter(item => item.id !== id);
    this.store.saveGallery(this.gallery); this.notice = 'Photo removed.';
  }
  deleteMessage(id: number): void { this.store.deleteMessage(id); this.refresh(); this.notice = 'Enquiry deleted.'; }
  logout(): void { this.store.logout(); this.router.navigate(['/admin/login']); }
}
