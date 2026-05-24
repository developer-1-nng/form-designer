import { Injectable, signal, computed } from '@angular/core';
import { FormRow, FormField, FieldType, DEFAULT_CONFIGS, FieldConfig } from '../models/field';

let _id = 1;
const uid = () => 'f' + (_id++);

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
    return {
      id: uid(),
      type,
      config: JSON.parse(JSON.stringify(DEFAULT_CONFIGS[type] || {}))
    };
  }

  addRow(type?: FieldType): FormRow {
    const row: FormRow = { id: uid(), cols: 1, fields: [] };
    if (type) {
      const f = this.createField(type);
      row.fields = [f];
      this.selectedFieldId.set(f.id);
    }
    this.rows.update(r => [...r, row]);
    return row;
  }

  addFieldToRow(rowId: string, type: FieldType) {
    const f = this.createField(type);
    this.rows.update(rows => rows.map(r =>
      r.id === rowId ? { ...r, fields: [...r.fields, f] } : r
    ));
    this.selectedFieldId.set(f.id);
  }

  removeField(rowId: string, fieldId: string) {
    this.rows.update(rows =>
      rows.map(r => r.id === rowId
        ? { ...r, fields: r.fields.filter(f => f.id !== fieldId) }
        : r
      ).filter(r => r.fields.length > 0)
    );
    if (this.selectedFieldId() === fieldId) this.selectedFieldId.set(null);
  }

  removeRow(rowId: string) {
    this.rows.update(rows => rows.filter(r => r.id !== rowId));
    this.selectedFieldId.set(null);
  }

  setRowCols(rowId: string, cols: 1 | 2 | 3) {
    this.rows.update(rows => rows.map(r => r.id === rowId ? { ...r, cols } : r));
  }

  updateFieldConfig(fieldId: string, config: FieldConfig) {
    this.rows.update(rows => rows.map(r => ({
      ...r,
      fields: r.fields.map(f => f.id === fieldId ? { ...f, config: { ...f.config, ...config } } : f)
    })));
  }

  selectField(id: string | null) {
    this.selectedFieldId.set(id);
  }

  clearAll() {
    this.rows.set([]);
    this.selectedFieldId.set(null);
  }

  getSchema() {
    return {
      title: 'Form Schema',
      version: '1.0',
      generatedBy: 'Angular Form Designer',
      layout: this.rows().map(r => ({
        id: r.id, columns: r.cols,
        fields: r.fields.map(f => ({ id: f.id, type: f.type, config: f.config }))
      }))
    };
  }

  loadSample() {
    this.clearAll();
    const mk = (type: FieldType, overrides: Partial<FieldConfig> = {}) => {
      const f = this.createField(type);
      f.config = { ...f.config, ...overrides };
      return f;
    };
    const makeRow = (cols: 1|2|3, ...fields: FormField[]): FormRow =>
      ({ id: uid(), cols, fields });

    this.rows.set([
      makeRow(1, mk('heading',   { text: 'Contact Information', size: 'h2' })),
      makeRow(2, mk('text',      { label: 'First Name', placeholder: 'John', required: true }),
                 mk('text',      { label: 'Last Name',  placeholder: 'Doe',  required: true })),
      makeRow(2, mk('email',     { label: 'Email Address', placeholder: 'john@example.com' }),
                 mk('phone',     { label: 'Phone Number' })),
      makeRow(1, mk('select',    { label: 'Department', options: ['Engineering','Design','Marketing','Sales','Support'] })),
      makeRow(1, mk('heading',   { text: 'Preferences', size: 'h2' })),
      makeRow(2, mk('radio',     { label: 'Experience Level', options: ['Junior','Mid-Level','Senior','Lead'] }),
                 mk('checkbox',  { label: 'Tech Skills', options: ['Angular','React','TypeScript','Node.js'] })),
      makeRow(1, mk('range',     { label: 'Expected Salary (K$)', min: 50, max: 200, defaultVal: 100 })),
      makeRow(2, mk('date',      { label: 'Available From' }),
                 mk('toggle',    { label: 'Open to Remote', defaultOn: true })),
      makeRow(1, mk('divider',   {})),
      makeRow(1, mk('textarea',  { label: 'Cover Letter', placeholder: 'Tell us about yourself…', rows: 5 })),
      makeRow(1, mk('file',      { label: 'Upload Resume', accept: '.pdf,.doc,.docx' })),
    ]);
  }
}
