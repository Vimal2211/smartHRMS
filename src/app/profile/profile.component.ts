import { Component } from '@angular/core';

@Component({ selector: 'app-profile', templateUrl: './profile.component.html' })
export class ProfileComponent {
  tab: 'Overview' | 'Payslips' = 'Overview';
  editing = false;
  info = [['Employee ID', 'E100'], ['Department', 'Engineering'], ['Manager', 'Meera Nair'], ['Joined', '12 Mar 2022'], ['Work email', 'arun@acme.com'], ['Phone', '+91 98765 43210']];
  payslips = [['November 2026', '₹ 72,400'], ['October 2026', '₹ 72,400'], ['September 2026', '₹ 70,150']];

  toggleEditing(): void { this.editing = !this.editing; }
  downloadPayslip(month: string): void {
    const blob = new Blob([`Payslip for ${month}\nEmployee: Vimal Dhanajeyan\nNet pay: 72,400`], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob); link.download = `${month}-payslip.txt`; link.click();
  }
}
