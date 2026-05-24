import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSliderModule } from '@angular/material/slider';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { FormDesignerService } from '../../services/form-designer.service';

@Component({
  selector: 'app-preview-form',
  standalone: true,
  imports: [CommonModule, FormsModule, MatButtonModule, MatFormFieldModule,
    MatInputModule, MatSelectModule, MatCheckboxModule, MatRadioModule,
    MatSlideToggleModule, MatSliderModule, MatDividerModule, MatIconModule, MatSnackBarModule],
  template: `
    <div class="preview-wrap">
      @if (svc.rows().length === 0) {
        <div class="preview-empty">
          <span class="material-symbols-rounded" style="font-size:56px;opacity:.25;color:var(--text3)">preview</span>
          <div style="font-size:16px;font-weight:600;color:var(--text2)">Nothing to preview yet</div>
          <div style="font-size:13px;color:var(--text3)">Go to Design tab and add some fields</div>
        </div>
      } @else {
        <div class="preview-card">
          <div class="preview-header">
            <div>
              <h1 class="preview-title">Form Preview</h1>
              <p class="preview-subtitle">Interactive preview — all fields are fully functional</p>
            </div>
            <div class="preview-badge">
              <span class="material-symbols-rounded fill-icon" style="font-size:14px;color:var(--blue)">verified</span>
              Live Preview
            </div>
          </div>

          <mat-divider style="margin-bottom:28px"></mat-divider>

          @for (row of svc.rows(); track row.id) {
            <div class="preview-row" [class]="'cols-' + row.cols">
              @for (field of row.fields; track field.id) {
                <div class="preview-field-wrap">
                  @if (field.type === 'divider') {
                    <mat-divider style="margin:8px 0"></mat-divider>
                  } @else if (field.type === 'heading') {
                    <div class="preview-heading"
                      [style.font-size]="field.config.size === 'h1' ? '24px' : field.config.size === 'h3' ? '15px' : '20px'"
                      [style.margin-top]="'4px'">
                      {{ field.config.text }}
                    </div>
                  } @else if (field.type === 'paragraph') {
                    <p class="preview-paragraph">{{ field.config.text }}</p>
                  } @else if (field.type === 'textarea') {
                    <mat-form-field appearance="outline" class="full-w">
                      <mat-label>{{ field.config.label }}{{ field.config.required ? ' *' : '' }}</mat-label>
                      <textarea matInput [rows]="field.config.rows || 4"
                        [placeholder]="field.config.placeholder || ''"
                        [disabled]="!!field.config.disabled"
                        [attr.maxlength]="field.config.maxLength || null"></textarea>
                      @if (field.config.helpText) { <mat-hint>{{ field.config.helpText }}</mat-hint> }
                    </mat-form-field>
                  } @else if (field.type === 'select') {
                    <mat-form-field appearance="outline" class="full-w">
                      <mat-label>{{ field.config.label }}{{ field.config.required ? ' *' : '' }}</mat-label>
                      <mat-select [disabled]="!!field.config.disabled">
                        @for (opt of field.config.options || []; track opt) {
                          <mat-option [value]="opt">{{ opt }}</mat-option>
                        }
                      </mat-select>
                      @if (field.config.helpText) { <mat-hint>{{ field.config.helpText }}</mat-hint> }
                    </mat-form-field>
                  } @else if (field.type === 'radio') {
                    <div class="choice-group">
                      <label class="choice-label">{{ field.config.label }}{{ field.config.required ? ' *' : '' }}</label>
                      @if (field.config.helpText) { <div class="choice-hint">{{ field.config.helpText }}</div> }
                      <mat-radio-group [style.flex-direction]="field.config.layout === 'horizontal' ? 'row' : 'column'" style="display:flex;gap:12px;flex-wrap:wrap">
                        @for (opt of field.config.options || []; track opt) {
                          <mat-radio-button [value]="opt" color="primary">{{ opt }}</mat-radio-button>
                        }
                      </mat-radio-group>
                    </div>
                  } @else if (field.type === 'checkbox') {
                    <div class="choice-group">
                      <label class="choice-label">{{ field.config.label }}{{ field.config.required ? ' *' : '' }}</label>
                      @if (field.config.helpText) { <div class="choice-hint">{{ field.config.helpText }}</div> }
                      <div [style.flex-direction]="field.config.layout === 'horizontal' ? 'row' : 'column'" style="display:flex;gap:8px;flex-wrap:wrap">
                        @for (opt of field.config.options || []; track opt) {
                          <mat-checkbox color="primary">{{ opt }}</mat-checkbox>
                        }
                      </div>
                    </div>
                  } @else if (field.type === 'toggle') {
                    <div class="toggle-preview">
                      <mat-slide-toggle color="primary" [checked]="!!field.config.defaultOn" [disabled]="!!field.config.disabled">
                        {{ field.config.label }}
                      </mat-slide-toggle>
                      @if (field.config.helpText) { <div class="choice-hint">{{ field.config.helpText }}</div> }
                    </div>
                  } @else if (field.type === 'range') {
                    <div class="choice-group">
                      <label class="choice-label">{{ field.config.label }}</label>
                      @if (field.config.helpText) { <div class="choice-hint">{{ field.config.helpText }}</div> }
                      <div style="display:flex;align-items:center;gap:12px">
                        <mat-slider [min]="+field.config.min!" [max]="+field.config.max!" [step]="+field.config.step!" style="flex:1" color="primary">
                          <input matSliderThumb [value]="+field.config.defaultVal!">
                        </mat-slider>
                        <span class="range-display">{{ field.config.defaultVal }}</span>
                      </div>
                    </div>
                  } @else if (field.type === 'file') {
                    <div class="choice-group">
                      <label class="choice-label">{{ field.config.label }}{{ field.config.required ? ' *' : '' }}</label>
                      @if (field.config.helpText) { <div class="choice-hint">{{ field.config.helpText }}</div> }
                      <div class="file-upload-zone">
                        <span class="material-symbols-rounded" style="font-size:32px;color:var(--text3)">cloud_upload</span>
                        <div style="font-size:14px;font-weight:500;color:var(--text2)">Drop files here or click to browse</div>
                        <div style="font-size:12px;color:var(--text3)">{{ field.config.accept !== '*' ? 'Accepts: ' + field.config.accept : 'Any file type' }}{{ field.config.multiple ? ' · Multiple allowed' : '' }}</div>
                      </div>
                    </div>
                  } @else {
                    <mat-form-field appearance="outline" class="full-w">
                      <mat-label>{{ field.config.label }}{{ field.config.required ? ' *' : '' }}</mat-label>
                      <input matInput [type]="field.type"
                        [placeholder]="field.config.placeholder || ''"
                        [disabled]="!!field.config.disabled"
                        [attr.minlength]="field.config.minLength || null"
                        [attr.min]="field.config.min || null"
                        [attr.max]="field.config.max || null">
                      @if (field.config.helpText) { <mat-hint>{{ field.config.helpText }}</mat-hint> }
                    </mat-form-field>
                  }
                </div>
              }
            </div>
          }

          <div class="submit-row">
            <button mat-flat-button color="primary" class="submit-btn" (click)="onSubmit()">
              <span class="material-symbols-rounded fill-icon">send</span>
              Submit Form
            </button>
            <button mat-stroked-button (click)="onReset()">
              <span class="material-symbols-rounded">refresh</span>
              Reset
            </button>
          </div>
        </div>
      }
    </div>
  `,
  styleUrls: ['./preview-form.component.scss']
})
export class PreviewFormComponent {
  svc = inject(FormDesignerService);
  snack = inject(MatSnackBar);

  onSubmit() {
    this.snack.open('✓ Form submitted successfully!', 'Close', { duration: 3000, panelClass: 'success-snack' });
  }
  onReset() {
    this.snack.open('Form reset', '', { duration: 1500 });
  }
}
