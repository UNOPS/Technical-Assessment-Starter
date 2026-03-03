import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { ApiService } from '../../services/api.service';
import { AuthService, AuthUser } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatIconModule,
  ],
  template: `
    <div class="login-container">
      <mat-card class="login-card">
        <mat-card-header>
          <mat-card-title>Assessment Portal</mat-card-title>
          <mat-card-subtitle>Sign in to continue</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          @if (backendStatus() === null) {
            <div class="status-check">
              <mat-spinner diameter="20" />
              <span>Checking backend connection...</span>
            </div>
          } @else if (backendStatus() === 'error') {
            <p class="status-error">
              Backend not reachable. Make sure it is running on http://localhost:5000
            </p>
          } @else if (backendStatus() === 'pending') {
            <p class="status-ok">Backend connected</p>
            <p class="status-pending">
              Awaiting configuration. Populate <code>appsettings.json</code> with the credentials from your assessment email, then restart the backend.
            </p>
          } @else {
            <p class="status-ok">Backend connected</p>

            <form (ngSubmit)="onLogin()" class="login-form">
              <mat-form-field appearance="outline">
                <mat-label>Username</mat-label>
                <input matInput [(ngModel)]="username" name="username" required autocomplete="username" />
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Password</mat-label>
                <input matInput [(ngModel)]="password" name="password" type="password" required autocomplete="current-password" />
              </mat-form-field>

              @if (error()) {
                <p class="login-error">{{ error() }}</p>
              }

              <button mat-flat-button type="submit" [disabled]="loading()">
                @if (loading()) {
                  <mat-spinner diameter="20" />
                } @else {
                  Sign in
                }
              </button>
            </form>
          }
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: `
    .login-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      padding: 16px;
    }
    .login-card {
      width: 100%;
      max-width: 400px;
    }
    .login-form {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-top: 16px;
    }
    .status-check {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--mat-sys-on-surface-variant);
    }
    .status-ok {
      color: #2e7d32;
      font-weight: 500;
    }
    .status-error {
      color: #c62828;
      font-weight: 500;
    }
    .status-pending {
      color: #e65100;
      font-weight: 500;
    }
    .status-pending code {
      background: rgba(0, 0, 0, 0.06);
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 0.9em;
    }
    .login-error {
      color: #c62828;
      margin: 0;
    }
  `,
})
export class LoginComponent {
  username = '';
  password = '';
  protected readonly loading = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly backendStatus = signal<string | null>(null);

  constructor(
    private readonly api: ApiService,
    private readonly auth: AuthService
  ) {
    this.api.get<{ status: string; configured: boolean }>('/health').subscribe({
      next: (res) => this.backendStatus.set(res.configured ? 'ok' : 'pending'),
      error: () => this.backendStatus.set('error'),
    });
  }

  onLogin(): void {
    if (!this.username || !this.password) return;

    this.loading.set(true);
    this.error.set(null);

    this.api.post<AuthUser>('/auth/login', {
      username: this.username,
      password: this.password,
    }).subscribe({
      next: (response) => {
        this.auth.login(response);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Invalid username or password.');
        this.loading.set(false);
      },
    });
  }
}
