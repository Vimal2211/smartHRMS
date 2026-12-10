import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, AuthUser } from '../core/auth.service';

interface NavItem { label: string; icon: string; link?: string; badge?: string; }

@Component({ selector: 'app-layout', templateUrl: './layout.component.html' })
export class LayoutComponent {
  drawerOpen = false;
  user: AuthUser | null;
  nav: NavItem[] = [
    { label: 'Dashboard', link: '/dashboard', icon: 'M3 12l9-9 9 9M5 10v10h14V10' },
    { label: 'Chat', link: '/chat', badge: '4', icon: 'M21 12a8 8 0 01-11.6 7.1L3 21l1.9-6.4A8 8 0 1121 12z' },
    { label: 'Attendance', link: '/attendance', icon: 'M12 6v6l4 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
    { label: 'Leave', link: '/leave', icon: 'M8 7V3m8 4V3M4 11h16M5 5h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z' },
    { label: 'Meetings', icon: 'M15 10l5-3v10l-5-3M3 7h12v10H3z' },
    { label: 'Employees', link: '/employees', icon: 'M17 20v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2M10 10a4 4 0 100-8 4 4 0 000 8z' },
    { label: 'Documents', link: '/documents', icon: 'M7 3h7l5 5v13H7zM14 3v5h5' },
    { label: 'My profile', link: '/profile', icon: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0' },
    { label: 'Shifts', link: '/shifts', icon: 'M4 6h16M4 12h10M4 18h16' },
    { label: 'Approvals', link: '/approvals', badge: '3', icon: 'M5 13l4 4L19 7' },
    { label: 'Payroll', link: '/payroll', icon: 'M3 7h18v12H3zM3 7l3-4h12l3 4M16 13h2' }
  ];

  constructor(private auth: AuthService, private router: Router) {
    this.user = auth.currentUser;
  }

  logout(): void {
    this.auth.logout();
    void this.router.navigate(['/auth']);
  }
}
