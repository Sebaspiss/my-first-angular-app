import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Card } from 'primeng/card';
import { Checkbox } from 'primeng/checkbox';
import { ButtonDirective } from 'primeng/button';
import { Divider } from 'primeng/divider';
import { Dialog } from 'primeng/dialog';
import { DocumentService } from '../services/document.service';
import { DocumentItem } from '../models/document.model';
import { DocPdfPreview } from './previews/pdf-preview';
import { DocExcelPreview } from './previews/excel-preview';
import { DocImagePreview } from './previews/image-preview';

@Component({
  selector: 'documents',
  imports: [
    Card,
    Checkbox,
    ButtonDirective,
    Divider,
    FormsModule,
    Dialog,
    DocPdfPreview,
    DocExcelPreview,
    DocImagePreview
  ],
  templateUrl: './documents.html'
})

export class Documents {
  protected documentService = inject(DocumentService);
  
  protected readonly documents = this.documentService.documents;
  protected readonly selectedIds = signal<ReadonlySet<number>>(new Set());
  protected readonly selectedCount = computed(() => this.selectedIds().size);
  
  protected readonly allSelected = computed(
    () => this.documents().length > 0 
    && this.selectedIds().size === this.documents().length
  );

  protected readonly openedDocument = signal<DocumentItem | null>(null);
  protected readonly isDownloading = signal(false);

  protected isSelected(id: number): boolean {
    return this.selectedIds().has(id);
  }

  protected toggle(id: number): void {
    this.selectedIds.update(ids => {
      const next = new Set(ids);
      
      next.has(id) 
      ? next.delete(id) 
      : next.add(id);
      
      return next;
    });
  }

  protected toggleAll(): void {
    this.selectedIds.set(
      this.allSelected() 
      ? new Set() 
      : new Set(this.documents().map(d => d.id)));
  }

  protected download(doc: DocumentItem): void {
    if (this.isDownloading())
      {
        return;
      }
    this.isDownloading.set(true);
    this.documentService.downloadDocument(doc);
    
    setTimeout(() => this.isDownloading.set(false), 600);
  }

  protected open(doc: DocumentItem): void {
    this.openedDocument.set(doc);
  }

  protected close(): void {
    this.openedDocument.set(null);
  }
}