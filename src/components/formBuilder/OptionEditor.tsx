import type { FormFieldOption } from '../../types/formBuilder';
import { useFormBuilderStore } from '../../store/formBuilderStore';
import styles from './OptionEditor.module.css';

interface OptionEditorProps {
  fieldId: string;
  options: FormFieldOption[];
}

export default function OptionEditor({ fieldId, options }: OptionEditorProps) {
  const { addOption, removeOption, updateOption } = useFormBuilderStore();

  return (
    <div className={styles.options}>
      <div className={styles.optionsLabel}>Options</div>
      {options.map((opt) => (
        <div key={opt.id} className={styles.optionRow}>
          <input
            type="text"
            placeholder="Label"
            value={opt.label}
            onChange={(e) =>
              updateOption(fieldId, opt.id, e.target.value, opt.value)
            }
          />
          <input
            type="text"
            placeholder="Value"
            value={opt.value}
            onChange={(e) =>
              updateOption(fieldId, opt.id, opt.label, e.target.value)
            }
          />
          <button
            className={styles.removeBtn}
            onClick={() => removeOption(fieldId, opt.id)}
            title="Remove option"
          >
            &times;
          </button>
        </div>
      ))}
      <button className={styles.addBtn} onClick={() => addOption(fieldId)}>
        + Add Option
      </button>
    </div>
  );
}
