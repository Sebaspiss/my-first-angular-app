import { computed, Injectable, signal } from "@angular/core";
import { Message } from "../components/messages";


@Injectable({ providedIn: 'root' })
export class MessagesService {
    
    // mock
  private data : Message[] = [
    {
      id: 1,
      title: 'Welcome!',
      preview: 'Thank you for registering on our fintech trading platform. We are excited to have you on board.\n\nExplore your dashboard to start analyzing the market in real time.',
      date: new Date('30/05/2026'),
      status: 'new'
    },
    {
      id: 2,
      title: 'System Update',
      preview: 'We have released new features to improve transaction security and speed.\n\nCheck your settings to manage customized notifications.',
      date: new Date('28/05/2026'),
      status: 'read'
    },
    {
      id: 3,
      title: 'Reminder',
      preview: 'Remember to complete uploading your identity document in the profile section to unlock all account trading limits.',
      date: new Date('25/05/2026'),
      status: 'read'
    }
  ];
  
  private readonly _messages = signal<Message[]>(this.data);

  readonly messages = this._messages.asReadonly();
  readonly unreadCount = computed(() => this._messages().filter(m => m.status === 'new').length);

  markAsRead(id: number): void {
    this._messages.update(list =>
      list.map(m => (m.id === id && m.status === 'new' ? { ...m, status: 'read' } : m))
    );
  }
}