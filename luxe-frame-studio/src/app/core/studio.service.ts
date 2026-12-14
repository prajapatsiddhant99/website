import { Injectable } from '@angular/core';

export interface StudioService {
  id: number; title: string; description: string; price: string; icon: string;
}
export interface GalleryItem {
  id: number; title: string; category: string; image: string;
}
export interface BookingMessage {
  id: number; name: string; email: string; phone: string; service: string;
  date: string; message: string; createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class StudioServiceStore {
  private readonly keys = {
    services: 'luxe_services', gallery: 'luxe_gallery',
    messages: 'luxe_messages', auth: 'luxe_admin_auth'
  };

  private defaultServices: StudioService[] = [
    { id: 1, title: 'Wedding Photography', description: 'Honest, timeless storytelling for your once-in-a-lifetime celebration.', price: 'From ₹25,000', icon: 'bi-heart' },
    { id: 2, title: 'Pre-Wedding', description: 'Beautifully composed stories that celebrate your connection.', price: 'From ₹12,000', icon: 'bi-camera' },
    { id: 3, title: 'Portrait Sessions', description: 'Natural portraits that capture your personality and confidence.', price: 'From ₹5,000', icon: 'bi-person' },
    { id: 4, title: 'Events & Celebrations', description: 'The details, people and moments that make every event special.', price: 'From ₹10,000', icon: 'bi-stars' }
  ];

  private defaultGallery: GalleryItem[] = [
    { id: 1, title: 'Golden Hour Vows', category: 'Wedding', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85' },
    { id: 2, title: 'The Quiet Promise', category: 'Wedding', image: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1000&q=85' },
    { id: 3, title: 'A Little Romance', category: 'Pre-Wedding', image: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1000&q=85' },
    { id: 4, title: 'Portrait in Light', category: 'Portrait', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85' },
    { id: 5, title: 'The Celebration', category: 'Events', image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=85' },
    { id: 6, title: 'Forever Together', category: 'Wedding', image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85' }
  ];

  private read<T>(key: string, fallback: T): T {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) as T : fallback;
    } catch { return fallback; }
  }
  private write<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  }

  getServices(): StudioService[] {
    const items = this.read<StudioService[] | null>(this.keys.services, null);
    if (!items) { this.write(this.keys.services, this.defaultServices); return [...this.defaultServices]; }
    return items;
  }
  saveServices(items: StudioService[]): void { this.write(this.keys.services, items); }

  getGallery(): GalleryItem[] {
    const items = this.read<GalleryItem[] | null>(this.keys.gallery, null);
    if (!items) { this.write(this.keys.gallery, this.defaultGallery); return [...this.defaultGallery]; }
    return items;
  }
  saveGallery(items: GalleryItem[]): void { this.write(this.keys.gallery, items); }

  getMessages(): BookingMessage[] { return this.read<BookingMessage[]>(this.keys.messages, []); }
  addMessage(message: Omit<BookingMessage, 'id' | 'createdAt'>): void {
    const all = this.getMessages();
    all.unshift({ ...message, id: Date.now(), createdAt: new Date().toISOString() });
    this.write(this.keys.messages, all);
  }
  deleteMessage(id: number): void {
    this.write(this.keys.messages, this.getMessages().filter(item => item.id !== id));
  }

  login(username: string, password: string): boolean {
    if (username === 'admin' && password === 'Luxe@123') {
      localStorage.setItem(this.keys.auth, 'true');
      return true;
    }
    return false;
  }
  isLoggedIn(): boolean { return localStorage.getItem(this.keys.auth) === 'true'; }
  logout(): void { localStorage.removeItem(this.keys.auth); }
}
