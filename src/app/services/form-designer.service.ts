import { Injectable, signal, computed } from '@angular/core';
import { FormRow, FormField, FieldType, DEFAULT_CONFIGS } from '../models/form.models';

let _id = 1;
const uid = () => 'f' + _id++;

@Injectable({ providedIn: 'root' })
export class FormDesignerService {
  rows = signal<FormRow[]>([]);
  selectedFieldId = signal<string | null>(null);

  selectedField = computed(() => {
    const id = this.selectedFieldId();
    if (!id) return null;
    for (const row of this.rows()) {
      const f = row.fields.find(f => f.id === id);
      if (f) return f;
    }
    return null;
  });

  fieldCount = computed(() => this.rows().reduce((a, r) => a + r.fields.length, 0));

  createField(type: FieldType): FormField {
    return { id: uid(), type, config: structuredClone(DEFAULT_CONFIGS[type] ?? {}) };
  }

  addRow(type?: FieldType): string {
    const row: FormRow = { id: uid(), cols: 1, fields: [] };
    if (type) {
      const field = this.createField(type);
      row.fields.push(field);
      this.rows.update(r => [...r, row]);
      this.selectedFieldId.set(field.id);
      return field.id;
    }
    this.rows.update(r => [...r, row]);
    return row.id;
  }

  addFieldToRow(rowId: string, type: FieldType) {
    const field = this.createField(type);
    this.rows.update(r => r.map(row => row.id === rowId ? { ...row, fields: [...row.fields, field] } : row));
    this.selectedFieldId.set(field.id);
  }

  removeField(rowId: string, fieldId: string) {
    this.rows.update(prev => {
      return prev.map(row => {
        if (row.id !== rowId) return row;
        return { ...row, fields: row.fields.filter(f => f.id !== fieldId) };
      }).filter(row => row.fields.length > 0);
    });
    if (this.selectedFieldId() === fieldId) this.selectedFieldId.set(null);
  }

  removeRow(rowId: string) {
    this.rows.update(r => r.filter(row => row.id !== rowId));
    this.selectedFieldId.set(null);
  }

  setRowCols(rowId: string, cols: 1 | 2 | 3) {
    this.rows.update(r => r.map(row => row.id === rowId ? { ...row, cols } : row));
  }

  updateField(updated: FormField) {
    this.rows.update(r => r.map(row => ({
      ...row,
      fields: row.fields.map(f => f.id === updated.id ? updated : f),
    })));
  }

  selectField(id: string) { this.selectedFieldId.set(id); }
  clearSelection() { this.selectedFieldId.set(null); }

  clear() { this.rows.set([]); this.selectedFieldId.set(null); }

  loadSample() {
    this.clear();
    _id = 1;
    const h1 = this.createField('heading'); h1.config.text = 'Contact Information'; h1.config.size = 'h2';
    const fn = this.createField('text'); fn.config.label = 'First Name'; fn.config.placeholder = 'John'; fn.config.required = true;
    const ln = this.createField('text'); ln.config.label = 'Last Name'; ln.config.placeholder = 'Doe'; ln.config.required = true;
    const em = this.createField('email'); em.config.label = 'Email Address';
    const ph = this.createField('phone');
    const dep = this.createField('select'); dep.config.label = 'Department'; dep.config.options = ['Engineering', 'Design', 'Marketing', 'Sales', 'Support'];
    const h2 = this.createField('heading'); h2.config.text = 'Preferences'; h2.config.size = 'h2';
    const exp = this.createField('radio'); exp.config.label = 'Experience Level'; exp.config.options = ['Junior', 'Mid-Level', 'Senior', 'Lead'];
    const skills = this.createField('checkbox'); skills.config.label = 'Skills'; skills.config.options = ['Angular', 'React', 'TypeScript', 'Node.js'];
    const sal = this.createField('range'); sal.config.label = 'Expected Salary (K$)'; sal.config.min = 50; sal.config.max = 200; sal.config.defaultVal = 100;
    const sd = this.createField('date'); sd.config.label = 'Available From';
    const remote = this.createField('toggle'); remote.config.label = 'Open to Remote'; remote.config.defaultOn = true;
    const div = this.createField('divider');
    const msg = this.createField('textarea'); msg.config.label = 'Cover Letter'; msg.config.placeholder = 'Tell us about yourself…'; msg.config.rows = 5;
    const resume = this.createField('file'); resume.config.label = 'Upload Resume'; resume.config.accept = '.pdf,.doc,.docx';

    this.rows.set([
      { id: uid(), cols: 1, fields: [h1] },
      { id: uid(), cols: 2, fields: [fn, ln] },
      { id: uid(), cols: 2, fields: [em, ph] },
      { id: uid(), cols: 1, fields: [dep] },
      { id: uid(), cols: 1, fields: [h2] },
      { id: uid(), cols: 2, fields: [exp, skills] },
      { id: uid(), cols: 1, fields: [sal] },
      { id: uid(), cols: 2, fields: [sd, remote] },
      { id: uid(), cols: 1, fields: [div] },
      { id: uid(), cols: 1, fields: [msg] },
      { id: uid(), cols: 1, fields: [resume] },
    ]);
  }

  getSchema() {
    return {
      title: 'Form Schema',
      version: '1.0',
      generatedBy: 'Form Designer — Angular Portfolio',
      layout: this.rows().map(r => ({
        id: r.id, columns: r.cols,
        fields: r.fields.map(f => ({ id: f.id, type: f.type, config: f.config })),
      })),
    };
  }
}
