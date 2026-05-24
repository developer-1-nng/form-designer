import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FormDesignerService } from '../../services/form-designer.service';
import { FieldCardComponent } from '../field-card/field-card.component';
import { FieldType, FormRow } from '../../models/form.models';

@Component({
  selector: 'app-canvas',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatTooltipModule, FieldCardComponent],
  template: `
    <div class="canvas-area"
      (dragover)="onAreaDragOver($event)"
      (dragleave)="onAreaDragLeave($event)"
      (drop)="onAreaDrop($event)">

      <div class="canvas-inner">

        @if (svc.rows().length === 0) {
          <div class="empty-state" [class.drop-ready]="dropOverArea()">
            <span class="material-symbols-rounded empty-icon">{{ dropOverArea() ? 'add_circle' : 'space_dashboard' }}</span>
            <div class="empty-title">{{ dropOverArea() ? 'Drop to add field' : 'Start building your form' }}</div>
            <div class="empty-sub">Drag fields from the palette, or load a sample form</div>
            <button mat-stroked-button class="empty-action" (click)="svc.loadSample()">
              <span class="material-symbols-rounded">auto_awesome</span>
              Load Sample Form
            </button>
          </div>
        } @else {
          @for (row of svc.rows(); track row.id) {
            <div class="canvas-row"
              [class.drop-over]="dropOverRow() === row.id"
              (dragover)="onRowDragOver($event, row.id)"
              (dragleave)="onRowDragLeave(row.id)"
              (drop)="onRowDrop($event, row.id)">

              <!-- Row toolbar -->
              <div class="row-toolbar">
                <span class="row-label">
                  <span class="material-symbols-rounded" style="font-size:13px">table_rows</span>
                  Row
                </span>
                <div class="col-picker">
                  @for (c of [1,2,3]; track c) {
                    <button class="col-btn" [class.active]="row.cols === c"
                      (click)="setRowCols(row.id, c)"
                      [matTooltip]="c + ' column' + (c > 1 ? 's' : '')">
                      {{ c }}
                    </button>
                  }
                </div>
                <button mat-icon-button class="row-delete" (click)="svc.removeRow(row.id)" matTooltip="Remove row" color="warn">
                  <span class="material-symbols-rounded" style="font-size:18px">delete</span>
                </button>
              </div>

              <!-- Fields grid -->
              <div class="fields-grid" [class]="'cols-' + row.cols">
                @for (field of row.fields; track field.id) {
                  <app-field-card
                    [field]="field"
                    [selected]="svc.selectedFieldId() === field.id"
                    (select)="svc.selectField(field.id)"
                    (remove)="svc.removeField(row.id, field.id)"
                  />
                }
                @if (row.fields.length === 0) {
                  <div class="row-empty-slot">
                    <span class="material-symbols-rounded" style="font-size:20px;color:var(--text3)">add</span>
                    Drop fields here
                  </div>
                }
              </div>
            </div>
          }
        }

        <!-- Drop zone at bottom -->
        <div class="bottom-drop-zone" [class.active]="dropOverArea()"
          (dragover)="onAreaDragOver($event)" (drop)="onAreaDrop($event)">
          <span class="material-symbols-rounded" style="font-size:16px">add_circle_outline</span>
          Drop here to add a new row
        </div>

      </div>
    </div>
  `,
  styleUrls: ['./canvas.component.scss']
})
export class CanvasComponent {
  svc = inject(FormDesignerService);
  dropOverArea = signal(false);
  dropOverRow = signal<string | null>(null);
  private _dragType: FieldType | null = null;

  setDragType(type: FieldType | null) { this._dragType = type; }
  setRowCols(rowId: string, cols: number) { this.svc.setRowCols(rowId, cols as 1|2|3); }

  onAreaDragOver(e: DragEvent) {
    e.preventDefault();
    const type = (e.dataTransfer?.getData('fieldType') || this._dragType) as FieldType;
    if (type) this.dropOverArea.set(true);
  }
  onAreaDragLeave(e: DragEvent) {
    const el = document.querySelector('.canvas-area');
    if (el && !el.contains(e.relatedTarget as Node)) this.dropOverArea.set(false);
  }
  onAreaDrop(e: DragEvent) {
    e.preventDefault();
    const type = (e.dataTransfer?.getData('fieldType') || this._dragType) as FieldType;
    if (type) { this.svc.addRow(type); this._dragType = null; }
    this.dropOverArea.set(false);
    this.dropOverRow.set(null);
  }

  onRowDragOver(e: DragEvent, rowId: string) {
    e.preventDefault(); e.stopPropagation();
    this.dropOverRow.set(rowId); this.dropOverArea.set(false);
  }
  onRowDragLeave(rowId: string) {
    if (this.dropOverRow() === rowId) this.dropOverRow.set(null);
  }
  onRowDrop(e: DragEvent, rowId: string) {
    e.preventDefault(); e.stopPropagation();
    const type = (e.dataTransfer?.getData('fieldType') || this._dragType) as FieldType;
    if (type) { this.svc.addFieldToRow(rowId, type); this._dragType = null; }
    this.dropOverRow.set(null);
  }
}
