import { useFormBuilderStore } from '../../store/formBuilderStore';
import FieldEditor from './FieldEditor';
import styles from './FieldList.module.css';

export default function FieldList() {
  const fields = useFormBuilderStore((s) => s.fields);

  if (fields.length === 0) {
    return (
      <div className={styles.empty}>
        No fields yet. Click "Add Field" to get started.
      </div>
    );
  }

  return (
    <div className={styles.list}>
      {fields.map((field, i) => (
        <FieldEditor
          key={field.id}
          field={field}
          index={i}
          total={fields.length}
        />
      ))}
    </div>
  );
}
