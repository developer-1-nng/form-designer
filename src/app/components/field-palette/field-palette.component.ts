import { Component, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTooltipModule } from '@angular/material/tooltip';
import { PALETTE_ITEMS, GROUP_ORDER, PaletteItem, FieldType } from '../../models/form.models';

@Component({
  selector: 'app-field-palette',
  standalone: true,
  imports: [CommonModule, MatTooltipModule],
  template: `
    <aside class="palette">
      <div class="palette-header">
        <span class="material-symbols-rounded" style="font-size:15px">widgets</span>
        Field Palette
      </div>
      <div class="palette-list">
        @for (group of groups; track group.name) {
          <div class="group-label">{{ group.name }}</div>
          @for (item of group.items; track item.type) {
            <div
              class="field-item"
              draggable="true"
              (dragstart)="onDragStart($event, item.type)"
              (dragend)="onDragEnd()"
              [matTooltip]="item.label"
              matTooltipPosition="right"
            >
              <div class="field-icon" [style.background]="item.bgColor" [style.color]="item.color">
                <span class="material-symbols-rounded fill-icon" style="font-size:16px">{{ item.icon }}</span>
              </div>
              <span>{{ item.label }}</span>
              <span class="drag-hint material-symbols-rounded">drag_indicator</span>
            </div>
          }
        }
      </div>
    </aside>
  `,
  styleUrls: ['./field-palette.component.scss']
})
export class FieldPaletteComponent {
  fieldDragStart = output<FieldType>();
  fieldDragEnd = output<void>();

  groups = GROUP_ORDER.map(name => ({
    name,
    items: PALETTE_ITEMS.filter(p => p.group === name)
  }));

  onDragStart(e: DragEvent, type: FieldType) {
    e.dataTransfer?.setData('fieldType', type);
    this.fieldDragStart.emit(type);
  }

  onDragEnd() { this.fieldDragEnd.emit(); }
}
