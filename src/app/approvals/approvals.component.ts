import { Component } from '@angular/core';

@Component({ selector: 'app-approvals', templateUrl: './approvals.component.html' })
export class ApprovalsComponent {
  kind = 'All'; kinds = ['All', 'Leave', 'Expense', 'WFH'];
  items = [
    { name: 'Priya S', kind: 'Leave', detail: 'Casual leave, 12–13 Dec', status: 'Pending' },
    { name: 'Rahul M', kind: 'WFH', detail: 'Work from home, 14 Dec', status: 'Pending' },
    { name: 'Divya R', kind: 'Expense', detail: 'Client travel ₹ 3,200', status: 'Pending' },
    { name: 'Karthik V', kind: 'Leave', detail: 'Sick leave, 9 Dec', status: 'Approved' }
  ];
  get list() { return this.items.filter(i => this.kind === 'All' || i.kind === this.kind); }
  set(i: { status: string }, s: string) { i.status = s; /* TODO: POST /api/approvals/{id} */ }
}
