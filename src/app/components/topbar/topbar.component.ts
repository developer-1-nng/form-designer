import { Component, output, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatTabsModule } from '@angular/material/tabs';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatTooltipModule, MatTabsModule],
  template: `
    <header class="topbar">
      <div class="logo">
        <div class="logo-mark">
          <span class="material-symbols-rounded fill-icon" style="font-size:16px;color:#fff">edit_square</span>
        </div>
        <span class="logo-text">Form Designer</span>
        <span class="badge">Angular · Portfolio</span>
      </div>

      <div class="tab-group">
        @for (tab of tabs; track tab.id) {
          <button class="tab-btn" [class.active]="activeTab() === tab.id" (click)="tabChange.emit(tab.id)">
            <span class="material-symbols-rounded" style="font-size:16px">{{ tab.icon }}</span>
            {{ tab.label }}
          </button>
        }
      </div>

      <div class="actions">
        <span class="stats-pill">
          <span class="material-symbols-rounded" style="font-size:14px">grid_view</span>
          {{ rows() }} rows · {{ fields() }} fields
        </span>

        <button mat-stroked-button (click)="onClear()" matTooltip="Clear canvas">
          <span class="material-symbols-rounded">delete_sweep</span>
          <span class="btn-label">Clear</span>
        </button>

        <button mat-stroked-button class="sample-btn" (click)="sampleLoad.emit()" matTooltip="Load sample job application form">
          <span class="material-symbols-rounded">auto_awesome</span>
          <span class="btn-label">Sample</span>
        </button>

        <button mat-flat-button color="primary" (click)="tabChange.emit('preview')" matTooltip="Preview rendered form">
          <span class="material-symbols-rounded fill-icon">play_circle</span>
          <span class="btn-label">Preview</span>
        </button>
      </div>
    </header>
  `,
  styleUrls: ['./topbar.component.scss']
})
export class TopbarComponent {
  tabs = [
    { id: 'design',  label: 'Design',  icon: 'design_services' },
    { id: 'preview', label: 'Preview', icon: 'visibility' },
    { id: 'schema',  label: 'Schema',  icon: 'data_object' },
  ];

  activeTab = input<string>('design');
  rows = input<number>(0);
  fields = input<number>(0);

  tabChange = output<string>();
  sampleLoad = output<void>();
  clearAll = output<void>();

  onClear() { this.clearAll.emit(); }
}
