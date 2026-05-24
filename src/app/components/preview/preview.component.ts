import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatSliderModule } from '@angular/material/slider';
import { MatDividerModule } from '@angular/material/divider';
import { FormDesignerService } from '../../services/form-designer.service';

@Component({
  selector: 'app-preview',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatIconModule, MatButtonModule, MatFormFieldModule, MatInputModule,
    MatSelectModule, MatSlideToggleModule, MatCheckboxModule, MatRadioModule, MatSliderModule, MatDividerModule
  ],
  templateUrl: './preview.component.html',
  styleUrls: ['./preview.component.scss']
})
export class PreviewComponent {
  svc = inject(FormDesignerService);
  rangeValues: Record<string, number> = {};

  getRangeValue(fieldId: string, defaultVal: number = 50): number {
    return this.rangeValues[fieldId] ?? defaultVal;
  }

  setRangeValue(fieldId: string, val: number) {
    this.rangeValues[fieldId] = val;
  }

  gridStyle(cols: number): string {
    return `repeat(${cols}, 1fr)`;
  }

  headingSize(size: string = 'h2'): string {
    return size === 'h1' ? '26px' : size === 'h3' ? '16px' : '20px';
  }
}
