import { Injectable, signal } from '@angular/core';

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private _notifications = signal<Notification[]>([]);
  readonly notifications = this._notifications.asReadonly();

  show(type: Notification['type'], message: string, duration = 3500) {
    const id = crypto.randomUUID();
    this._notifications.update(list => [...list, { id, type, message }]);
    setTimeout(() => this.dismiss(id), duration);
  }

  success(message: string) { this.show('success', message); }
  error(message: string) { this.show('error', message, 5000); }
  info(message: string) { this.show('info', message); }
  warning(message: string) { this.show('warning', message); }

  dismiss(id: string) {
    this._notifications.update(list => list.filter(n => n.id !== id));
  }
}
