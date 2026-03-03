import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, MatToolbarModule, MatButtonModule, MatIconModule],
  template: `
    <mat-toolbar color="primary">
      <span>Assessment Portal</span>
      <span class="spacer"></span>
      <span class="user-info">{{ auth.user()?.displayName }} ({{ auth.user()?.role }})</span>
      <button mat-icon-button (click)="auth.logout()" aria-label="Sign out">
        <mat-icon>logout</mat-icon>
      </button>
    </mat-toolbar>

    <main class="shell-content">
      <router-outlet />
    </main>
  `,
  styles: `
    .spacer {
      flex: 1 1 auto;
    }
    .user-info {
      font-size: 14px;
      margin-right: 8px;
      opacity: 0.9;
    }
    .shell-content {
      padding: 24px;
      max-width: 1200px;
      margin: 0 auto;
    }
  `,
})
export class ShellComponent {
  constructor(protected readonly auth: AuthService) {}
}
