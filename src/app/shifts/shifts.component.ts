import { Component, OnInit } from '@angular/core';
import { HrmsService, ShiftRow } from '../core/hrms.service';

@Component({ selector: 'app-shifts', templateUrl: './shifts.component.html' })
export class ShiftsComponent implements OnInit {
  days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  order = ['Morning', 'Evening', 'Night', 'Off'];
  tone: Record<string, string> = { Morning: 'bg-sun/50', Evening: 'bg-brand-soft text-brand', Night: 'bg-ink text-white', Off: 'bg-ink/5 text-ink/40' };
  rows: ShiftRow[] = [];
  published = false;

  constructor(private hrms: HrmsService) {}
  ngOnInit(): void { this.hrms.getShiftRows().subscribe(rows => this.rows = rows); }

  cycle(r: ShiftRow, i: number) {
    r.s[i] = this.order[(this.order.indexOf(r.s[i]) + 1) % this.order.length];
    this.hrms.updateShiftRows(this.rows).subscribe();
  }

  publish(): void {
    this.hrms.updateShiftRows(this.rows).subscribe(() => this.published = true);
  }
}
