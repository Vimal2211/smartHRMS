import { Component, OnInit } from '@angular/core';
import { HrmsService, LeaveRequest } from '../core/hrms.service';

@Component({ selector: 'app-leave', templateUrl: './leave.component.html' })
export class LeaveComponent implements OnInit {
  balances = [
    { type: 'Casual', left: 7, total: 12, color: 'bg-brand text-white', icon: 'calendar' },
    { type: 'Sick', left: 9, total: 10, color: 'bg-mint text-ink', icon: 'heart' },
    { type: 'Earned', left: 14, total: 18, color: 'bg-sun text-ink', icon: 'spark' },
    { type: 'Comp-off', left: 1, total: 2, color: 'bg-white text-ink border border-ink/10', icon: 'clock' }
  ];

  form = { type: 'Casual', from: '', to: '', reason: '', halfDay: false, halfPeriod: 'First half' as 'First half' | 'Second half' };
  history: LeaveRequest[] = [];
  error = '';
  success = '';
  filter: 'All' | 'Pending' | 'Approved' | 'Rejected' = 'All';
  today = new Date().toISOString().split('T')[0];
  now = new Date();
  

  constructor(private hrms: HrmsService) {}

  ngOnInit(): void { this.loadHistory(); }

  get filteredHistory() {
    return this.history.filter(item => this.filter === 'All' || item.status === this.filter);
  }

  get leaveDays() {
    if (!this.form.from) return 0;
    const start = new Date(this.form.from);
    const end = this.form.to ? new Date(this.form.to) : start;
    if (end < start) return 0;
    let count = 0;
    for (const date = new Date(start); date <= end; date.setDate(date.getDate() + 1)) {
      if (date.getDay() !== 0 && date.getDay() !== 6) count++;
    }
    return this.form.halfDay ? 0.5 : count;
  }

  loadHistory(): void { this.hrms.getLeaveRequests().subscribe(items => this.history = items); }

  tone(s: string) {
    return s === 'Approved' ? 'bg-mint/25 text-ink' : s === 'Pending' ? 'bg-sun/40 text-ink' : 'bg-rose/25 text-rose';
  }

  apply(): void {
    this.error = '';
    this.success = '';

    if (!this.form.from) { this.error = 'Select your leave start date.'; return; }
    if (this.form.from < this.today) { this.error = 'Leave start date cannot be in the past.'; return; }
    if (this.form.to && this.form.to < this.form.from) { this.error = 'End date cannot be before the start date.'; return; }
    if (!this.form.reason.trim()) { this.error = 'Please provide a reason for your leave.'; return; }

    const balance = this.balances.find(item => item.type === this.form.type);
    if (balance && this.leaveDays > balance.left) {
      this.error = `Only ${balance.left} ${balance.type.toLowerCase()} leave days are available.`;
      return;
    }

    const start = new Date(this.form.from);
    const end = this.form.to ? new Date(this.form.to) : start;
    const dateLabel = new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'short' }).format(start);
    const endLabel = this.form.to
      ? new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'short' }).format(end)
      : dateLabel;

    const request: LeaveRequest = {
      type: this.form.type,
      dates: dateLabel === endLabel
        ? `${dateLabel}${this.form.halfDay ? ` · ${this.form.halfPeriod}` : ''}`
        : `${dateLabel} – ${endLabel}${this.form.halfDay ? ` · ${this.form.halfPeriod}` : ''}`,
      status: 'Pending',
      days: this.leaveDays,
      halfDay: this.form.halfDay ? this.form.halfPeriod : undefined
    };

    this.hrms.applyLeave(request).subscribe(items => {
      this.history = items;
      this.success = 'Leave request submitted successfully.';
      if (balance) balance.left = Math.max(0, balance.left - this.leaveDays);
      this.form = { type: 'Casual', from: '', to: '', reason: '', halfDay: false, halfPeriod: 'First half' };
    });
  }

  cancel(item: LeaveRequest): void {
    if (item.status !== 'Pending') return;
    this.hrms.cancelLeave(item).subscribe(items => {
      this.history = items;
      const balance = this.balances.find(entry => entry.type === item.type);
      if (balance) balance.left = Math.min(balance.total, balance.left + (item.days ?? 1));
      this.success = 'Pending leave request cancelled. Balance restored.';
    });
  }
}
