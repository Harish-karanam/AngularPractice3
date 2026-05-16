import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe, TitleCasePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DashboardService } from '../core/services/dashboard.service';
import { DealService } from '../core/services/deal.service';
import { AuthService } from '../core/services/auth.service';
import { NotificationService } from '../core/services/notification.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  standalone: true,
  imports: [CommonModule, DatePipe, TitleCasePipe, RouterModule, MatCardModule, MatIconModule, MatProgressSpinnerModule]
})
export class DashboardComponent implements OnInit {
  dashboardStats: any = {
    totalDeals: 0,
    totalValue: 0,
    activeUsers: 0,
    upcomingDeals: 0
  };

  pipelineData: any[] = [];
  recentDeals: any[] = [];
  loading = false;

  constructor(
    private dashboardService: DashboardService,
    private dealService: DealService,
    public authService: AuthService,
    private notification: NotificationService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  // Template-friendly getters for legacy template references
  get totalDeals(): number { return this.dashboardStats?.totalDeals ?? 0; }
  get totalValue(): number { return this.dashboardStats?.totalValue ?? 0; }
  get activeUsers(): number { return this.dashboardStats?.activeUsers ?? 0; }
  get upcomingDeals(): any[] { return this.dashboardStats?.upcomingDealsList ?? []; }
  get pipelineSummary(): any[] { return this.pipelineData || []; }

  loadDashboardData(): void {
    this.loading = true;

    this.dashboardService.getDashboardStats().subscribe({
      next: (stats) => {
        this.dashboardStats = stats || this.dashboardStats;
      },
      error: () => {
        this.notification.showError('Failed to load dashboard statistics');
      }
    });

    this.dashboardService.getPipelineSummary().subscribe({
      next: (summary) => {
        this.pipelineData = summary?.pipelineData || [];
      },
      error: () => {
        this.notification.showError('Failed to load pipeline summary');
      }
    });

    this.dealService.getAllDeals(0, 5).subscribe({
      next: (response) => {
        this.recentDeals = response?.content || [];
        this.loading = false;
      },
      error: () => {
        this.notification.showError('Failed to load recent deals');
        this.loading = false;
      }
    });
  }

  formatCurrency(value: number): string {
    if (value == null) return '$0';
    if (value >= 1000000) {
      return '$' + (value / 1000000).toFixed(1) + 'M';
    } else if (value >= 1000) {
      return '$' + (value / 1000).toFixed(1) + 'K';
    }
    return '$' + value;
  }

  getStageClass(stage: string): string {
    if (!stage) return '';
    const s = stage.toLowerCase();
    if (s.includes('prospect')) return 'prospect';
    if (s.includes('evaluation')) return 'evaluation';
    if (s.includes('term')) return 'term-sheet';
    if (s.includes('closed')) return 'closed';
    if (s.includes('lost')) return 'lost';
    return '';
  }
}