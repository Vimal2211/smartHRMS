import { Component } from '@angular/core';

@Component({ selector: 'app-employees', templateUrl: './employees.component.html' })
export class EmployeesComponent {
  q = ''; status = 'All';
  statuses = ['All', 'Active', 'Onboarding', 'Probation'];
  employees = [
    { id: 'E101', name: 'Priya Sharma', role: 'UI Designer', dept: 'Design', status: 'Active', color: 'bg-rose' },
    { id: 'E102', name: 'Rahul Menon', role: 'Backend Developer', dept: 'Engineering', status: 'Probation', color: 'bg-brand' },
    { id: 'E103', name: 'Sneha Iyer', role: 'HR Executive', dept: 'People', status: 'Onboarding', color: 'bg-mint' },
    { id: 'E104', name: 'Karthik V', role: 'Accountant', dept: 'Finance', status: 'Active', color: 'bg-sun' },
    { id: 'E105', name: 'Divya R', role: 'QA Engineer', dept: 'Engineering', status: 'Onboarding', color: 'bg-brand' }
  ];
  tasks = [
    { t: 'Upload ID and address proof', done: true }, { t: 'Sign offer letter', done: true },
    { t: 'Bank and PF details', done: false }, { t: 'Laptop and access card', done: false }, { t: 'Policy acknowledgement', done: false }
  ];

  get list() { return this.employees.filter(e => (this.status === 'All' || e.status === this.status) && (e.name + e.role + e.dept).toLowerCase().includes(this.q.toLowerCase())); }
  get progress() { return Math.round(this.tasks.filter(t => t.done).length / this.tasks.length * 100); }
  badge(s: string) { return s === 'Active' ? 'bg-mint/25' : s === 'Onboarding' ? 'bg-sun/40' : 'bg-brand-soft text-brand'; }

  addEmployee(): void {
    const name = window.prompt('Employee name');
    if (!name?.trim()) return;
    const role = window.prompt('Job role', 'Employee') || 'Employee';
    const dept = window.prompt('Department', 'General') || 'General';
    const id = 'E' + (106 + this.employees.length);
    this.employees.unshift({ id, name: name.trim(), role: role.trim(), dept: dept.trim(), status: 'Onboarding', color: 'bg-mint' });
  }
}
