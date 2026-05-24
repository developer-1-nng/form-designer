import { Component, inject, signal, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TopbarComponent } from './components/topbar/topbar.component';
import { FieldPaletteComponent } from './components/field-palette/field-palette.component';
import { CanvasComponent } from './components/canvas/canvas.component';
import { ConfigPanelComponent } from './components/config-panel/config-panel.component';
import { PreviewFormComponent } from './components/preview-form/preview-form.component';
import { SchemaViewComponent } from './components/schema-view/schema-view.component';
import { FormDesignerService } from './services/form-designer.service';
import { FieldType } from './models/form.models';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TopbarComponent, FieldPaletteComponent, CanvasComponent,
    ConfigPanelComponent, PreviewFormComponent, SchemaViewComponent],
  template: `
    <div class="app-shell">
      <app-topbar
        [activeTab]="activeTab()"
        [rows]="svc.rows().length"
        [fields]="svc.fieldCount()"
        (tabChange)="activeTab.set($event)"
        (sampleLoad)="svc.loadSample()"
        (clearAll)="svc.clear()"
      />
      @if (activeTab() === 'design') {
        <div class="design-layout">
          <app-field-palette
            (fieldDragStart)="onFieldDragStart($event)"
            (fieldDragEnd)="onFieldDragEnd()"
          />
          <app-canvas #canvas />
          <app-config-panel />
        </div>
      }
      @if (activeTab() === 'preview') {
        <div class="tab-view"><app-preview-form /></div>
      }
      @if (activeTab() === 'schema') {
        <div class="tab-view"><app-schema-view /></div>
      }
    </div>
  `,
  styleUrls: ['./app.scss']
})
export class AppComponent {
  @ViewChild('canvas') canvasRef!: CanvasComponent;
  svc = inject(FormDesignerService);
  activeTab = signal('design');

  onFieldDragStart(type: FieldType) {
    setTimeout(() => { if (this.canvasRef) this.canvasRef.setDragType(type); });
  }
  onFieldDragEnd() {
    if (this.canvasRef) this.canvasRef.setDragType(null);
  }
}
