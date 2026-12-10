import { Component, OnInit } from '@angular/core';
import { ApprovalItem, HrmsService } from '../core/hrms.service';

@Component({ selector: 'app-approvals', templateUrl: './approvals.component.html' })
export class ApprovalsComponent implements OnInit {
  kind = 'All'; kinds = ['All', 'Leave', 'Expense', 'WFH'];
  items: ApprovalItem[] = [];

  constructor(private hrms: HrmsService) {}

  ngOnInit(): void { this.hrms.getApprovals().subscribe(items => this.items = items); }
  get list() { return this.items.filter(i => this.kind === 'All' || i.kind === this.kind); }
  set(i: ApprovalItem, status: ApprovalItem['status']) {
    this.hrms.updateApproval(i.id, status).subscribe(items => this.items = items);
  }
}
