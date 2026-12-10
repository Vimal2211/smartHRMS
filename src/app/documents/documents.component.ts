import { Component } from '@angular/core';

@Component({ selector: 'app-documents', templateUrl: './documents.component.html' })
export class DocumentsComponent {
  folder = 'All';
  folders = ['All', 'Personal', 'Company policies', 'Payslips', 'Contracts'];
  files = [
    { name: 'Offer letter.pdf', folder: 'Contracts', size: '180 KB', date: '3 Jan 2026' },
    { name: 'Leave policy 2026.pdf', folder: 'Company policies', size: '95 KB', date: '1 Jan 2026' },
    { name: 'Aadhaar.jpg', folder: 'Personal', size: '420 KB', date: '4 Jan 2026' },
    { name: 'Payslip Nov 2026.pdf', folder: 'Payslips', size: '60 KB', date: '1 Dec 2026' }
  ];
  get list() { return this.files.filter(f => this.folder === 'All' || f.folder === this.folder); }
  upload(e: Event) {
    const f = (e.target as HTMLInputElement).files?.[0]; if (!f) return;
    this.files.unshift({ name: f.name, folder: this.folder === 'All' ? 'Personal' : this.folder, size: Math.ceil(f.size / 1024) + ' KB', date: 'Today' });
    // TODO: POST /api/documents (multipart)
  }
  open(file: { name: string }): void {
    const blob = new Blob([`Smart HRMS document preview\n${file.name}`], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob); link.download = file.name + '.txt'; link.click();
  }
}
