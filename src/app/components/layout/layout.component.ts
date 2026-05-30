import { Component } from '@angular/core';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.css'],
  standalone: false
})
export class LayoutComponent {
  menuOpen = false;

  navItems = [
    { path: '/products',   label: 'Products',   icon: '📦' },
    { path: '/api-tester', label: 'API Tester', icon: '🔬' },
  ];

  constructor(public notifications: NotificationService) {}

  dismiss(id: string) { this.notifications.dismiss(id); }
}
