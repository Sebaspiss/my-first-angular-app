import { Component, computed, inject, signal } from '@angular/core';
import { Card } from 'primeng/card';
import { Badge } from 'primeng/badge';
import { Divider } from 'primeng/divider';
import { Dialog } from 'primeng/dialog';
import { ButtonDirective } from 'primeng/button';
import { MessagesService } from '../services/messages.service';

export type MessageStatus = 'new' | 'read';

export interface Message {
   id: number,
   title: string,
   preview: string,
   date: Date,
   status: MessageStatus
}

@Component({
  selector: 'messages',
  imports: [
    Card,
    Badge,
    Divider,
    Dialog,
    ButtonDirective
  ],
  templateUrl: './messages.html'
})

export class Messages {
  private readonly messagesService = inject(MessagesService);

  protected readonly messages = this.messagesService.messages;
  protected readonly selectedId = signal<number | null>(null);
  protected readonly selectedMessage = computed(
    () => this.messages().find(m => m.id === this.selectedId()) ?? null
  );

  protected open(msg: Message): void {
    this.selectedId.set(msg.id);
    this.messagesService.markAsRead(msg.id);
  }

  protected close(): void {
    this.selectedId.set(null);
  }

  protected severity(status: MessageStatus): 'danger' | 'success' {
    return status === 'new' ? 'danger' : 'success';
  }
}