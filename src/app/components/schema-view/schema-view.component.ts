import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { FormDesignerService } from '../../services/form-designer.service';

@Component({
  selector: 'app-schema-view',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatTooltipModule, MatSnackBarModule],
  template: `
    <div class="schema-wrap">
      <div class="schema-header">
        <div>
          <h2 class="schema-title">JSON Schema</h2>
          <p class="schema-sub">Export-ready form structure — pipe this to your Angular FormBuilder service</p>
        </div>
        <div style="display:flex;gap:8px">
          <button mat-stroked-button (click)="copy()" matTooltip="Copy to clipboard">
            <span class="material-symbols-rounded" style="font-size:16px">{{ copied() ? 'check_circle' : 'content_copy' }}</span>
            {{ copied() ? 'Copied!' : 'Copy' }}
          </button>
          <button mat-flat-button color="primary" (click)="download()">
            <span class="material-symbols-rounded" style="font-size:16px">download</span>
            Download
          </button>
        </div>
      </div>
      <div class="schema-card">
        <div class="code-toolbar">
          <span class="material-symbols-rounded" style="font-size:14px;color:var(--blue)">data_object</span>
          <span>form-schema.json</span>
          <div style="display:flex;gap:6px;margin-left:auto">
            <span class="dot" style="background:#ff5f57"></span>
            <span class="dot" style="background:#febc2e"></span>
            <span class="dot" style="background:#28c840"></span>
          </div>
        </div>
        <pre class="code-block">{{ schema() }}</pre>
      </div>
    </div>
  `,
  styleUrls: ['./schema-view.component.scss']
})
export class SchemaViewComponent {
  svc = inject(FormDesignerService);
  snack = inject(MatSnackBar);
  copied = signal(false);

  schema = () => JSON.stringify(this.svc.getSchema(), null, 2);

  copy() {
    navigator.clipboard.writeText(this.schema());
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
    this.snack.open('Schema copied to clipboard!', '', { duration: 2000 });
  }

  download() {
    const blob = new Blob([this.schema()], { type: 'application/json' });
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: 'form-schema.json' });
    a.click(); URL.revokeObjectURL(a.href);
  }
}
