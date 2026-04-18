import { useState } from 'react';
import type { FormField } from '../../types/formBuilder';
import styles from './FormRenderer.module.css';

interface FormRendererProps {
  fields: FormField[];
}

export default function FormRenderer({ fields }: FormRendererProps) {
  const [values, setValues] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    fields.forEach((f) => {
      init[f.id] = '';
    });
    return init;
  });

  const setValue = (id: string, value: string) =>
    setValues((prev) => ({ ...prev, [id]: value }));

  const toCamelCase = (str: string) =>
    str
      .trim()
      .toLowerCase()
      .replace(/[^a-zA-Z0-9]+(.)/g, (_, c: string) => c.toUpperCase());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const output: Record<string, string> = {};
    fields.forEach((f) => {
      output[toCamelCase(f.label || f.id)] = values[f.id];
    });
    console.log('Form Submitted:', output);
    alert('Form submitted! Check console for data.');
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {fields.map((field) => (
        <div key={field.id} className={styles.fieldGroup}>
          {field.type !== 'checkbox' && (
            <label className={styles.label}>
              {field.label || 'Untitled'}
              {field.required && <span className={styles.required}>*</span>}
            </label>
          )}
          {renderField(field, values[field.id], (v) => setValue(field.id, v))}
        </div>
      ))}
      <button type="submit" className={styles.submitBtn}>
        Submit
      </button>
    </form>
  );
}

function renderField(
  field: FormField,
  value: string,
  onChange: (v: string) => void,
) {
  switch (field.type) {
    case 'text':
    case 'email':
    case 'number':
    case 'date':
      return (
        <input
          className={styles.input}
          type={field.type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={field.required}
        />
      );
    case 'textarea':
      return (
        <textarea
          className={styles.textarea}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={field.required}
        />
      );
    case 'select':
      return (
        <select
          className={styles.select}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={field.required}
        >
          <option value="">-- Select --</option>
          {field.options.map((opt) => (
            <option key={opt.id} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      );
    case 'radio':
      return (
        <div className={styles.radioGroup}>
          {field.options.map((opt) => (
            <label key={opt.id} className={styles.radioOption}>
              <input
                type="radio"
                name={field.id}
                value={opt.value}
                checked={value === opt.value}
                onChange={() => onChange(opt.value)}
                required={field.required && value === ''}
              />
              {opt.label}
            </label>
          ))}
        </div>
      );
    case 'checkbox':
      return (
        <label className={styles.checkboxOption}>
          <input
            type="checkbox"
            checked={value === 'true'}
            onChange={(e) => onChange(String(e.target.checked))}
          />
          {field.label || 'Check'}
        </label>
      );
    default:
      return null;
  }
}
