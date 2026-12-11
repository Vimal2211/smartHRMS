import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, delay, of, throwError } from 'rxjs';

export interface AuthUser {
  name: string;
  email: string;
  companyCode: string;
  role: string;
  initials: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly storageKey = 'smart_hrms_session';
  private readonly userSubject = new BehaviorSubject<AuthUser | null>(this.readSession());
  get token() { return localStorage.getItem('token'); }
  get role() { return localStorage.getItem('role') ?? ''; }
  readonly user$ = this.userSubject.asObservable();

  login(companyCode: string, email: string, password: string): Observable<AuthUser> {
    if (!companyCode.trim() || !email.trim() || password.length < 8) {
      return throwError(() => new Error('Enter valid company, email and password details.'));
    }

    const user: AuthUser = {
      name: 'Vimal Dhanajeyan',
      email,
      companyCode: companyCode.trim(),
      role: 'Employee',
      initials: 'VD'
    };

    return of(user).pipe(delay(600));
  }

  establishSession(user: AuthUser): void {
    localStorage.setItem(this.storageKey, JSON.stringify({ user, token: 'mock-jwt-token' }));
    this.userSubject.next(user);
  }

  loginWithMicrosoft(): Observable<AuthUser> {
    const user: AuthUser = {
      name: 'Vimal Dhanajeyan', email: 'vimal.dhanajeyan@acme.com', companyCode: 'acme-india', role: 'Employee', initials: 'VD'
    };
    return of(user).pipe(delay(500));
  }

  logout(): void {
    localStorage.removeItem(this.storageKey);
    localStorage.removeItem('smart_hrms_remembered_login');
    this.userSubject.next(null);
  }

  get currentUser(): AuthUser | null { return this.userSubject.value; }
  get isAuthenticated(): boolean { return !!this.currentUser; }

  private readSession(): AuthUser | null {
    try {
      const session = localStorage.getItem(this.storageKey);
      return session ? JSON.parse(session).user : null;
    } catch {
      return null;
    }
  }
}
