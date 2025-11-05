import { Component } from '@angular/core';

type StatTone = 'positive' | 'neutral' | 'alert';

interface StatCard {
  label: string;
  count: number;
  meta: string;
  href: string;
  ariaLabel: string;
  tone: StatTone;
}

interface QuickLink {
  title: string;
  subtitle: string;
  cta: string;
  href: string;
  ariaLabel: string;
  badge?: string;
  highlight?: boolean;
}

interface ChecklistItem {
  title: string;
  description: string;
  done: boolean;
}

interface InsightItem {
  title: string;
  description: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  readonly statCards: StatCard[] = [
    {
      label: 'Active / Approved Permits',
      count: 0,
      meta: 'Ready for travel',
      href: '#',
      ariaLabel: 'View active and approved permits, currently 0 records',
      tone: 'positive'
    },
    {
      label: 'Pending Actions',
      count: 0,
      meta: 'Awaiting your response',
      href: '#',
      ariaLabel: 'View pending permit actions, currently 0 records',
      tone: 'neutral'
    },
    {
      label: 'Rejected Permits',
      count: 0,
      meta: 'Needs review',
      href: '#',
      ariaLabel: 'View rejected permits, currently 0 records',
      tone: 'alert'
    }
  ];

  readonly quickLinks: QuickLink[] = [
    {
      title: 'Pending follow-ups',
      subtitle: 'See tasks that need additional documents or clarifications.',
      cta: 'Review tasks',
      href: '#',
      ariaLabel: 'Review pending follow-up tasks',
      badge: '0 pending'
    },
    {
      title: 'Invite crew collaborators',
      subtitle: 'Share access with crew to upload manifests and certificates.',
      cta: 'Manage access',
      href: '#',
      ariaLabel: 'Manage crew access',
      highlight: true
    },
    {
      title: 'Document library',
      subtitle: 'Find latest templates for landing permits and visa requirements.',
      cta: 'Browse files',
      href: '#',
      ariaLabel: 'Browse document library'
    }
  ];

  readonly checklist: ChecklistItem[] = [
    {
      title: 'Upload crew manifest',
      description: 'Ensure all passport details are captured and double-checked.',
      done: true
    },
    {
      title: 'Attach insurance certificate',
      description: 'Confirm coverage dates include the planned arrival window.',
      done: false
    },
    {
      title: 'Confirm slot allocation',
      description: 'Coordinate with operations for runway availability and fees.',
      done: false
    }
  ];

  readonly insights: InsightItem[] = [
    {
      title: 'Average approval time: 36 hours',
      description: 'Submissions with complete crew details are cleared faster.'
    },
    {
      title: '2 airports require updated health forms',
      description: 'Review travel advisories to avoid surprise holds on arrival.'
    },
    {
      title: 'Template refresh recommended',
      description: 'Last permit template update was 4 months ago.'
    }
  ];

  readonly insightsUpdatedAt = '2h ago';

  get completedChecklist(): number {
    return this.checklist.filter((item) => item.done).length;
  }
}
