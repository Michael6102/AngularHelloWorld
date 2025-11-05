import { Component } from '@angular/core';

interface Statistics {
  activePermits: number;
  pendingActions: number;
  rejectedPermits: number;
  totalApplications: number;
}

interface Activity {
  type: 'success' | 'warning' | 'info';
  description: string;
  timestamp: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Landing Permit Applicant';

  // Statistics data
  statistics: Statistics = {
    activePermits: 0,
    pendingActions: 0,
    rejectedPermits: 0,
    totalApplications: 0
  };

  // Recent activities
  recentActivities: Activity[] = [
    // Uncomment and populate when you have actual data
    // {
    //   type: 'success',
    //   description: 'Permit #LP-2024-001 has been approved',
    //   timestamp: '2 hours ago'
    // },
    // {
    //   type: 'warning',
    //   description: 'Action required for Application #LP-2024-003',
    //   timestamp: '5 hours ago'
    // },
    // {
    //   type: 'info',
    //   description: 'New application #LP-2024-004 submitted successfully',
    //   timestamp: '1 day ago'
    // }
  ];

  constructor() {
    // Initialize with sample data or fetch from API
    this.loadStatistics();
    this.loadRecentActivities();
  }

  /**
   * Load statistics from API or local storage
   * In a real application, this would be an HTTP call
   */
  loadStatistics(): void {
    // TODO: Replace with actual API call
    // Example: this.statisticsService.getStatistics().subscribe(data => {
    //   this.statistics = data;
    // });
    
    // For now, using mock data
    this.statistics = {
      activePermits: 0,
      pendingActions: 0,
      rejectedPermits: 0,
      totalApplications: 0
    };
  }

  /**
   * Load recent activities from API
   * In a real application, this would be an HTTP call
   */
  loadRecentActivities(): void {
    // TODO: Replace with actual API call
    // Example: this.activityService.getRecentActivities().subscribe(data => {
    //   this.recentActivities = data;
    // });
    
    // For now, keeping activities empty
    this.recentActivities = [];
  }

  /**
   * Navigate to different sections of the application
   * @param route - The route to navigate to
   * @param event - Optional click event to prevent default behavior
   */
  navigateTo(route: string, event?: Event): void {
    if (event) {
      event.preventDefault();
    }
    
    console.log(`Navigating to: ${route}`);
    
    // TODO: Implement actual routing logic
    // Example: this.router.navigate([`/${route}`]);
    
    // For now, just log the navigation
    switch (route) {
      case 'active-permits':
        console.log('Navigating to Active Permits page');
        break;
      case 'pending-actions':
        console.log('Navigating to Pending Actions page');
        break;
      case 'rejected-permits':
        console.log('Navigating to Rejected Permits page');
        break;
      case 'applications':
        console.log('Navigating to My Applications page');
        break;
      case 'apply':
        console.log('Navigating to New Application form');
        break;
      case 'visa-requirements':
        console.log('Opening Visa Requirements information');
        break;
      case 'all-activity':
        console.log('Navigating to All Activities page');
        break;
      case 'help':
        console.log('Opening Help documentation');
        break;
      case 'terms':
        console.log('Opening Terms and Conditions');
        break;
      case 'privacy':
        console.log('Opening Privacy Policy');
        break;
      default:
        console.log(`Unknown route: ${route}`);
    }
  }

  /**
   * Refresh statistics data
   */
  refreshStatistics(): void {
    console.log('Refreshing statistics...');
    this.loadStatistics();
  }

  /**
   * Refresh recent activities
   */
  refreshActivities(): void {
    console.log('Refreshing activities...');
    this.loadRecentActivities();
  }
}
