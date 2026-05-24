export type FieldType =
  | 'text' | 'email' | 'number' | 'password' | 'phone' | 'textarea'
  | 'select' | 'radio' | 'checkbox' | 'toggle'
  | 'date' | 'time' | 'range' | 'file'
  | 'heading' | 'paragraph' | 'divider';

export interface FieldConfig {
  label?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  helpText?: string;
  // text/number
  min?: any;
  max?: any;
  step?: number;
  minLength?: number;
  maxLength?: number;
  // select/radio/checkbox
  options?: string[];
  layout?: 'vertical' | 'horizontal';
  // toggle
  defaultOn?: boolean;
  // range
  defaultVal?: number;
  // file
  accept?: string;
  multiple?: boolean;
  // heading
  text?: string;
  size?: 'h1' | 'h2' | 'h3';
  // number rows
  rows?: number;
}

export interface FormField {
  id: string;
  type: FieldType;
  config: FieldConfig;
}

export interface FormRow {
  id: string;
  cols: 1 | 2 | 3;
  fields: FormField[];
}

export interface FieldTypeDef {
  type: FieldType;
  label: string;
  group: string;
  icon: string;
  color: string;
  bgColor: string;
}

export const FIELD_TYPE_DEFS: FieldTypeDef[] = [
  { type: 'text',      label: 'Text Input',   group: 'Input',     icon: 'text_fields',    color: '#1565c0', bgColor: '#e3f2fd' },
  { type: 'email',     label: 'Email',         group: 'Input',     icon: 'email',          color: '#c62828', bgColor: '#ffebee' },
  { type: 'number',    label: 'Number',        group: 'Input',     icon: 'tag',            color: '#2e7d32', bgColor: '#e8f5e9' },
  { type: 'password',  label: 'Password',      group: 'Input',     icon: 'lock',           color: '#e65100', bgColor: '#fff3e0' },
  { type: 'phone',     label: 'Phone',         group: 'Input',     icon: 'phone',          color: '#00695c', bgColor: '#e0f2f1' },
  { type: 'textarea',  label: 'Textarea',      group: 'Input',     icon: 'notes',          color: '#6a1b9a', bgColor: '#f3e5f5' },
  { type: 'select',    label: 'Dropdown',      group: 'Selection', icon: 'arrow_drop_down_circle', color: '#1565c0', bgColor: '#e3f2fd' },
  { type: 'radio',     label: 'Radio Group',   group: 'Selection', icon: 'radio_button_checked', color: '#00695c', bgColor: '#e0f2f1' },
  { type: 'checkbox',  label: 'Checkboxes',    group: 'Selection', icon: 'check_box',      color: '#6a1b9a', bgColor: '#f3e5f5' },
  { type: 'toggle',    label: 'Toggle',        group: 'Selection', icon: 'toggle_on',      color: '#c62828', bgColor: '#ffebee' },
  { type: 'date',      label: 'Date Picker',   group: 'Pickers',   icon: 'calendar_today', color: '#e65100', bgColor: '#fff3e0' },
  { type: 'time',      label: 'Time Picker',   group: 'Pickers',   icon: 'schedule',       color: '#1565c0', bgColor: '#e3f2fd' },
  { type: 'range',     label: 'Range Slider',  group: 'Pickers',   icon: 'linear_scale',   color: '#00695c', bgColor: '#e0f2f1' },
  { type: 'file',      label: 'File Upload',   group: 'Pickers',   icon: 'upload_file',    color: '#6a1b9a', bgColor: '#f3e5f5' },
  { type: 'heading',   label: 'Heading',       group: 'Layout',    icon: 'title',          color: '#37474f', bgColor: '#eceff1' },
  { type: 'paragraph', label: 'Paragraph',     group: 'Layout',    icon: 'short_text',     color: '#546e7a', bgColor: '#f5f5f5' },
  { type: 'divider',   label: 'Divider',       group: 'Layout',    icon: 'horizontal_rule',color: '#78909c', bgColor: '#f5f5f5' },
];

export const DEFAULT_CONFIGS: Record<string, FieldConfig> = {
  text:      { label: 'Text Input',            placeholder: 'Enter text…',          required: false, helpText: '' },
  email:     { label: 'Email Address',          placeholder: 'you@example.com',       required: true,  helpText: '' },
  number:    { label: 'Number',                 placeholder: '0',                     required: false, min: '', max: '' },
  password:  { label: 'Password',              placeholder: '••••••••',               required: true,  minLength: 8, helpText: 'Minimum 8 characters' },
  phone:     { label: 'Phone Number',           placeholder: '+1 (555) 000-0000',     required: false },
  textarea:  { label: 'Message',               placeholder: 'Type your message…',    required: false, rows: 4, maxLength: 500 },
  select:    { label: 'Select Option',          required: false, options: ['Option A', 'Option B', 'Option C'] },
  radio:     { label: 'Choose One',             required: false, options: ['Option A', 'Option B', 'Option C'], layout: 'vertical' },
  checkbox:  { label: 'Select All That Apply',  required: false, options: ['Option A', 'Option B', 'Option C'], layout: 'vertical' },
  toggle:    { label: 'Enable Feature',         required: false, defaultOn: false },
  date:      { label: 'Date',                   required: false, min: '', max: '' },
  time:      { label: 'Time',                   required: false },
  range:     { label: 'Value',                  required: false, min: 0, max: 100, step: 1, defaultVal: 50 },
  file:      { label: 'Upload File',            required: false, accept: '*', multiple: false },
  heading:   { text: 'Section Heading',         size: 'h2' },
  paragraph: { text: 'Add descriptive text here…' },
  divider:   {},
};
