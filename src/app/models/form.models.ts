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
  options?: string[];
  layout?: 'vertical' | 'horizontal';
  rows?: number;
  maxLength?: number;
  minLength?: number;
  min?: number | string;
  max?: number | string;
  step?: number;
  defaultVal?: number;
  defaultOn?: boolean;
  multiple?: boolean;
  accept?: string;
  text?: string;
  size?: 'h1' | 'h2' | 'h3';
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

export interface PaletteItem {
  type: FieldType;
  label: string;
  group: string;
  icon: string;
  color: string;
  bgColor: string;
}

export const PALETTE_ITEMS: PaletteItem[] = [
  { type: 'text',      label: 'Text Input',   group: 'Input',     icon: 'text_fields',     color: '#2563eb', bgColor: '#eff4ff' },
  { type: 'email',     label: 'Email',        group: 'Input',     icon: 'alternate_email',  color: '#db2777', bgColor: '#fdf2f8' },
  { type: 'number',    label: 'Number',       group: 'Input',     icon: 'pin',              color: '#16a34a', bgColor: '#f0fdf4' },
  { type: 'password',  label: 'Password',     group: 'Input',     icon: 'lock',             color: '#d97706', bgColor: '#fffbeb' },
  { type: 'phone',     label: 'Phone',        group: 'Input',     icon: 'call',             color: '#0d9488', bgColor: '#f0fdfa' },
  { type: 'textarea',  label: 'Textarea',     group: 'Input',     icon: 'notes',            color: '#7c3aed', bgColor: '#f5f3ff' },
  { type: 'select',    label: 'Dropdown',     group: 'Selection', icon: 'expand_circle_down',color: '#2563eb', bgColor: '#eff4ff' },
  { type: 'radio',     label: 'Radio Group',  group: 'Selection', icon: 'radio_button_checked', color: '#0d9488', bgColor: '#f0fdfa' },
  { type: 'checkbox',  label: 'Checkboxes',   group: 'Selection', icon: 'check_box',        color: '#7c3aed', bgColor: '#f5f3ff' },
  { type: 'toggle',    label: 'Toggle',       group: 'Selection', icon: 'toggle_on',        color: '#db2777', bgColor: '#fdf2f8' },
  { type: 'date',      label: 'Date Picker',  group: 'Pickers',   icon: 'calendar_month',   color: '#d97706', bgColor: '#fffbeb' },
  { type: 'time',      label: 'Time Picker',  group: 'Pickers',   icon: 'schedule',         color: '#2563eb', bgColor: '#eff4ff' },
  { type: 'range',     label: 'Range Slider', group: 'Pickers',   icon: 'tune',             color: '#0d9488', bgColor: '#f0fdfa' },
  { type: 'file',      label: 'File Upload',  group: 'Pickers',   icon: 'upload_file',      color: '#7c3aed', bgColor: '#f5f3ff' },
  { type: 'heading',   label: 'Heading',      group: 'Layout',    icon: 'title',            color: '#12151e', bgColor: '#f0f1f5' },
  { type: 'paragraph', label: 'Paragraph',    group: 'Layout',    icon: 'segment',          color: '#4a4f63', bgColor: '#f0f1f5' },
  { type: 'divider',   label: 'Divider',      group: 'Layout',    icon: 'horizontal_rule',  color: '#8a90a8', bgColor: '#f0f1f5' },
];

export const GROUP_ORDER = ['Input', 'Selection', 'Pickers', 'Layout'];

export const DEFAULT_CONFIGS: Record<FieldType, FieldConfig> = {
  text:      { label: 'Text Input',            placeholder: 'Enter text…',          required: false, helpText: '', disabled: false },
  email:     { label: 'Email Address',          placeholder: 'you@example.com',      required: true,  helpText: '' },
  number:    { label: 'Number',                 placeholder: '0',                    required: false, min: '', max: '', helpText: '' },
  password:  { label: 'Password',               placeholder: '••••••••',             required: true,  minLength: 8, helpText: 'Min 8 characters' },
  phone:     { label: 'Phone Number',           placeholder: '+1 (555) 000-0000',    required: false, helpText: '' },
  textarea:  { label: 'Message',                placeholder: 'Type here…',           required: false, rows: 4, maxLength: 500, helpText: '' },
  select:    { label: 'Select Option',                                               required: false, helpText: '', options: ['Option A', 'Option B', 'Option C'] },
  radio:     { label: 'Choose One',                                                  required: false, helpText: '', options: ['Option A', 'Option B', 'Option C'], layout: 'vertical' },
  checkbox:  { label: 'Select All That Apply',                                       required: false, helpText: '', options: ['Option A', 'Option B', 'Option C'], layout: 'vertical' },
  toggle:    { label: 'Enable Feature',                                              required: false, helpText: '', defaultOn: false },
  date:      { label: 'Date',                                                        required: false, helpText: '', min: '', max: '' },
  time:      { label: 'Time',                                                        required: false, helpText: '' },
  range:     { label: 'Value',                                                       required: false, helpText: '', min: 0, max: 100, step: 1, defaultVal: 50 },
  file:      { label: 'Upload File',                                                 required: false, helpText: '', accept: '*', multiple: false },
  heading:   { text: 'Section Heading', size: 'h2' },
  paragraph: { text: 'Add descriptive text here…' },
  divider:   {},
};
