import { Component, input, output, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FormField, PALETTE_ITEMS } from '../../models/form.models';

@Component({
  selector: 'app-field-card',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule, MatTooltipModule],
  template: `
    <div class="field-card" [class.selected]="selected()" (click)="select.emit()">
      <div class="type-badge" [style.background]="paletteInfo()?.bgColor" [style.color]="paletteInfo()?.color">
        <span class="material-symbols-rounded fill-icon" style="font-size:12px">{{ paletteInfo()?.icon }}</span>
        {{ field().type }}
      </div>

      <div class="preview-content">
        @if (field().type === 'heading') {
          <div class="preview-heading" [style.fontSize]="field().config.size === 'h1' ? '18px' : field().config.size === 'h3' ? '13px' : '15px'">
            {{ field().config.text || 'Heading' }}
          </div>
        } @else if (field().type === 'paragraph') {
          <div class="preview-paragraph">{{ (field().config.text || '').substring(0, 55) }}{{ (field().config.text || '').length > 55 ? '…' : '' }}</div>
        } @else if (field().type === 'divider') {
          <div class="preview-divider"></div>
        } @else if (field().type === 'toggle') {
          <div class="preview-toggle-row">
            <span class="preview-label">{{ field().config.label }}{{ field().config.required ? ' *' : '' }}</span>
            <div class="mini-toggle" [class.on]="field().config.defaultOn">
              <div class="mini-thumb"></div>
            </div>
          </div>
        } @else if (field().type === 'range') {
          <div class="preview-label">{{ field().config.label }}{{ field().config.required ? ' *' : '' }}</div>
          <div class="preview-range">
            <div class="range-track">
              <div class="range-fill" [style.width]="rangePercent() + '%'"></div>
            </div>
            <span class="range-val">{{ field().config.defaultVal }}</span>
          </div>
        } @else if (field().type === 'radio' || field().type === 'checkbox') {
          <div class="preview-label">{{ field().config.label }}{{ field().config.required ? ' *' : '' }}</div>
          <div class="preview-options">
            @for (opt of (field().config.options || []).slice(0,3); track opt) {
              <span class="preview-chip">{{ opt }}</span>
            }
          </div>
        } @else {
          <div class="preview-label">{{ field().config.label }}{{ field().config.required ? ' *' : '' }}</div>
          <div class="preview-input">{{ field().config.placeholder || '—' }}</div>
        }
      </div>

      <button class="remove-btn" mat-icon-button (click)="$event.stopPropagation(); remove.emit()" matTooltip="Remove field">
        <span class="material-symbols-rounded" style="font-size:16px">close</span>
      </button>
    </div>
  `,
 
  styleUrls: ['./field-card.component.scss']
})
export class FieldCardComponent {
  field = input.required<FormField>();
  selected = input(false);
  select = output<void>();
  remove = output<void>();

  paletteInfo = computed(() => PALETTE_ITEMS.find(p => p.type === this.field().type));
  rangePercent = computed(() => {
    const cfg = this.field().config;
    const mn = Number(cfg.min ?? 0), mx = Number(cfg.max ?? 100), val = Number(cfg.defaultVal ?? 50);
    return Math.round(((val - mn) / (mx - mn)) * 100);
  });
}
