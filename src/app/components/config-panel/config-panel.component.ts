import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FormDesignerService } from '../../services/form-designer.service';
import { FormField, FieldConfig, PALETTE_ITEMS } from '../../models/form.models';

@Component({
  selector: 'app-config-panel',
  standalone: true,
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatInputModule,
    MatSelectModule, MatSlideToggleModule, MatButtonModule, MatIconModule,
    MatDividerModule, MatTooltipModule],
  template: `
    <div class="config-panel">
      <div class="panel-header">
        <span class="material-symbols-rounded" style="font-size:15px">tune</span>
        Field Configuration
      </div>

      @if (!svc.selectedField()) {
        <div class="empty-config">
          <span class="material-symbols-rounded empty-icon">touch_app</span>
          <p>Select a field on the canvas to configure it</p>
        </div>
      } @else {
        <div class="config-scroll">
          <!-- Field type chip -->
          <div class="field-chip" [style.background]="paletteInfo()?.bgColor" [style.color]="paletteInfo()?.color">
            <span class="material-symbols-rounded fill-icon" style="font-size:15px">{{ paletteInfo()?.icon }}</span>
            {{ svc.selectedField()!.type }}
          </div>

          @if (svc.selectedField()!.type === 'heading') {
            <div class="section">
              <div class="section-title">Content</div>
              <mat-form-field appearance="outline" class="full-w">
                <mat-label>Heading Text</mat-label>
                <input matInput [(ngModel)]="field.config.text" (ngModelChange)="update()">
              </mat-form-field>
              <mat-form-field appearance="outline" class="full-w">
                <mat-label>Size</mat-label>
                <mat-select [(ngModel)]="field.config.size" (ngModelChange)="update()">
                  <mat-option value="h1">H1 — Large</mat-option>
                  <mat-option value="h2">H2 — Medium</mat-option>
                  <mat-option value="h3">H3 — Small</mat-option>
                </mat-select>
              </mat-form-field>
            </div>
          } @else if (svc.selectedField()!.type === 'paragraph') {
            <div class="section">
              <div class="section-title">Content</div>
              <mat-form-field appearance="outline" class="full-w">
                <mat-label>Paragraph Text</mat-label>
                <textarea matInput rows="4" [(ngModel)]="field.config.text" (ngModelChange)="update()"></textarea>
              </mat-form-field>
            </div>
          } @else if (svc.selectedField()!.type !== 'divider') {
            <!-- BASIC -->
            <div class="section">
              <div class="section-title">
                <span class="material-symbols-rounded" style="font-size:13px">info</span>
                Basic
              </div>
              <mat-form-field appearance="outline" class="full-w">
                <mat-label>Label</mat-label>
                <input matInput [(ngModel)]="field.config.label" (ngModelChange)="update()">
              </mat-form-field>
              @if (!['radio','checkbox','toggle','range','file'].includes(svc.selectedField()!.type)) {
                <mat-form-field appearance="outline" class="full-w">
                  <mat-label>Placeholder</mat-label>
                  <input matInput [(ngModel)]="field.config.placeholder" (ngModelChange)="update()">
                </mat-form-field>
              }
              <mat-form-field appearance="outline" class="full-w">
                <mat-label>Help Text</mat-label>
                <input matInput [(ngModel)]="field.config.helpText" (ngModelChange)="update()">
              </mat-form-field>
            </div>

            <!-- VALIDATION -->
            <div class="section">
              <div class="section-title">
                <span class="material-symbols-rounded" style="font-size:13px">verified</span>
                Validation
              </div>
              <div class="toggle-row">
                <mat-slide-toggle [(ngModel)]="field.config.required" (ngModelChange)="update()" color="primary">
                  Required field
                </mat-slide-toggle>
              </div>
              @if (svc.selectedField()!.type !== 'range') {
                <div class="toggle-row">
                  <mat-slide-toggle [(ngModel)]="field.config.disabled" (ngModelChange)="update()">
                    Disabled
                  </mat-slide-toggle>
                </div>
              }
              @if (svc.selectedField()!.type === 'textarea') {
                <mat-form-field appearance="outline" class="full-w">
                  <mat-label>Max Length</mat-label>
                  <input matInput type="number" [(ngModel)]="field.config.maxLength" (ngModelChange)="update()">
                </mat-form-field>
              }
              @if (svc.selectedField()!.type === 'password') {
                <mat-form-field appearance="outline" class="full-w">
                  <mat-label>Min Length</mat-label>
                  <input matInput type="number" [(ngModel)]="field.config.minLength" (ngModelChange)="update()">
                </mat-form-field>
              }
              @if (svc.selectedField()!.type === 'number') {
                <div class="two-col">
                  <mat-form-field appearance="outline">
                    <mat-label>Min</mat-label>
                    <input matInput type="number" [(ngModel)]="field.config.min" (ngModelChange)="update()">
                  </mat-form-field>
                  <mat-form-field appearance="outline">
                    <mat-label>Max</mat-label>
                    <input matInput type="number" [(ngModel)]="field.config.max" (ngModelChange)="update()">
                  </mat-form-field>
                </div>
              }
            </div>

            <!-- OPTIONS for select/radio/checkbox -->
            @if (['select','radio','checkbox'].includes(svc.selectedField()!.type)) {
              <div class="section">
                <div class="section-title">
                  <span class="material-symbols-rounded" style="font-size:13px">list</span>
                  Options
                </div>
                @for (opt of field.config.options || []; track $index; let i = $index) {
                  <div class="option-row">
                    <mat-form-field appearance="outline" class="flex-1" subscriptSizing="dynamic">
                      <input matInput [ngModel]="opt" (ngModelChange)="updateOption(i, $event)">
                    </mat-form-field>
                    <button mat-icon-button color="warn" (click)="removeOption(i)" matTooltip="Remove">
                      <span class="material-symbols-rounded" style="font-size:18px">remove_circle_outline</span>
                    </button>
                  </div>
                }
                <button mat-stroked-button class="add-opt-btn" (click)="addOption()">
                  <span class="material-symbols-rounded" style="font-size:16px">add_circle_outline</span>
                  Add Option
                </button>
              </div>
              @if (['radio','checkbox'].includes(svc.selectedField()!.type)) {
                <div class="section">
                  <div class="section-title">Display</div>
                  <mat-form-field appearance="outline" class="full-w">
                    <mat-label>Layout</mat-label>
                    <mat-select [(ngModel)]="field.config.layout" (ngModelChange)="update()">
                      <mat-option value="vertical">Vertical</mat-option>
                      <mat-option value="horizontal">Horizontal</mat-option>
                    </mat-select>
                  </mat-form-field>
                </div>
              }
            }

            <!-- RANGE -->
            @if (svc.selectedField()!.type === 'range') {
              <div class="section">
                <div class="section-title">
                  <span class="material-symbols-rounded" style="font-size:13px">tune</span>
                  Range Settings
                </div>
                <div class="two-col">
                  <mat-form-field appearance="outline">
                    <mat-label>Min</mat-label>
                    <input matInput type="number" [(ngModel)]="field.config.min" (ngModelChange)="update()">
                  </mat-form-field>
                  <mat-form-field appearance="outline">
                    <mat-label>Max</mat-label>
                    <input matInput type="number" [(ngModel)]="field.config.max" (ngModelChange)="update()">
                  </mat-form-field>
                </div>
                <div class="two-col">
                  <mat-form-field appearance="outline">
                    <mat-label>Step</mat-label>
                    <input matInput type="number" [(ngModel)]="field.config.step" (ngModelChange)="update()">
                  </mat-form-field>
                  <mat-form-field appearance="outline">
                    <mat-label>Default</mat-label>
                    <input matInput type="number" [(ngModel)]="field.config.defaultVal" (ngModelChange)="update()">
                  </mat-form-field>
                </div>
              </div>
            }

            <!-- TOGGLE -->
            @if (svc.selectedField()!.type === 'toggle') {
              <div class="section">
                <div class="section-title">Toggle Settings</div>
                <div class="toggle-row">
                  <mat-slide-toggle [(ngModel)]="field.config.defaultOn" (ngModelChange)="update()" color="primary">
                    Default state: On
                  </mat-slide-toggle>
                </div>
              </div>
            }

            <!-- DATE -->
            @if (svc.selectedField()!.type === 'date') {
              <div class="section">
                <div class="section-title">Date Range</div>
                <div class="two-col">
                  <mat-form-field appearance="outline">
                    <mat-label>Min Date</mat-label>
                    <input matInput type="date" [(ngModel)]="field.config.min" (ngModelChange)="update()">
                  </mat-form-field>
                  <mat-form-field appearance="outline">
                    <mat-label>Max Date</mat-label>
                    <input matInput type="date" [(ngModel)]="field.config.max" (ngModelChange)="update()">
                  </mat-form-field>
                </div>
              </div>
            }

            <!-- FILE -->
            @if (svc.selectedField()!.type === 'file') {
              <div class="section">
                <div class="section-title">File Settings</div>
                <mat-form-field appearance="outline" class="full-w">
                  <mat-label>Accept Types</mat-label>
                  <input matInput [(ngModel)]="field.config.accept" (ngModelChange)="update()" placeholder=".pdf,.jpg,*">
                  <mat-hint>e.g. .pdf,.jpg or * for all</mat-hint>
                </mat-form-field>
                <div class="toggle-row" style="margin-top:8px">
                  <mat-slide-toggle [(ngModel)]="field.config.multiple" (ngModelChange)="update()" color="primary">
                    Allow multiple files
                  </mat-slide-toggle>
                </div>
              </div>
            }
          }
        </div>
      }
    </div>
  `,
  styleUrls: ['./config-panel.component.scss']
})
export class ConfigPanelComponent {
  svc = inject(FormDesignerService);

  get field(): FormField { return this.svc.selectedField()!; }

  paletteInfo = computed(() => {
    const f = this.svc.selectedField();
    return f ? PALETTE_ITEMS.find(p => p.type === f.type) : null;
  });

  update() {
    const f = this.svc.selectedField();
    if (f) this.svc.updateField({ ...f, config: { ...f.config } });
  }

  updateOption(i: number, val: string) {
    const opts = [...(this.field.config.options || [])];
    opts[i] = val;
    this.field.config.options = opts;
    this.update();
  }
  addOption() {
    this.field.config.options = [...(this.field.config.options || []), 'New Option'];
    this.update();
  }
  removeOption(i: number) {
    const opts = [...(this.field.config.options || [])];
    opts.splice(i, 1);
    this.field.config.options = opts;
    this.update();
  }
}
