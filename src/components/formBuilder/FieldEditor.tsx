import type { FieldType, FormField } from '../../types/formBuilder';
import { useFormBuilderStore } from '../../store/formBuilderStore';
import OptionEditor from './OptionEditor';
import styles from './FieldEditor.module.css';

const FIELD_TYPES: { value: FieldType; label: string }[] = [
  { value: 'text', label: 'Text' },
  { value: 'textarea', label: 'Textarea' },
  { value: 'number', label: 'Number' },
  { value: 'email', label: 'Email' },
  { value: 'date', label: 'Date' },
  { value: 'select', label: 'Select' },
  { value: 'radio', label: 'Radio' },
  { value: 'checkbox', label: 'Checkbox' },
];

interface FieldEditorProps {
  field: FormField;
  index: number;
  total: number;
}

export default function FieldEditor({ field, index, total }: FieldEditorProps) {
  const {
    updateFieldLabel,
    updateFieldType,
    updateFieldRequired,
    removeField,
    moveFieldUp,
    moveFieldDown,
  } = useFormBuilderStore();

  const hasOptions = field.type === 'select' || field.type === 'radio';

  return (
    <div className={styles.field}>
      <div className={styles.header}>
        <input
          className={styles.labelInput}
          type="text"
          placeholder="Field label"
          value={field.label}
          onChange={(e) => updateFieldLabel(field.id, e.target.value)}
        />
        <select
          className={styles.typeSelect}
          value={field.type}
          onChange={(e) =>
            updateFieldType(field.id, e.target.value as FieldType)
          }
        >
          {FIELD_TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      {hasOptions && (
        <OptionEditor fieldId={field.id} options={field.options} />
      )}

      <div className={styles.controls}>
        <label className={styles.requiredLabel}>
          <input
            type="checkbox"
            checked={field.required}
            onChange={(e) => updateFieldRequired(field.id, e.target.checked)}
          />
          Required
        </label>
        <span className={styles.spacer} />
        <button
          className={styles.iconBtn}
          disabled={index === 0}
          onClick={() => moveFieldUp(field.id)}
          title="Move up"
        >
          &uarr;
        </button>
        <button
          className={styles.iconBtn}
          disabled={index === total - 1}
          onClick={() => moveFieldDown(field.id)}
          title="Move down"
        >
          &darr;
        </button>
        <button
          className={styles.deleteBtn}
          onClick={() => removeField(field.id)}
          title="Remove field"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
