import { useNavigate } from 'react-router-dom';
import { useFormBuilderStore } from '../store/formBuilderStore';
import FieldList from '../components/formBuilder/FieldList';
import styles from './FormBuilderPage.module.css';

export default function FormBuilderPage() {
  const { fields, addField, clearForm } = useFormBuilderStore();
  const navigate = useNavigate();

  return (
    <div>
      <div className={styles.header}>
        <h1 className={styles.heading}>Form Builder</h1>
        <button className={styles.addBtn} onClick={addField}>
          + Add Field
        </button>
        <button
          className={styles.previewBtn}
          onClick={() => navigate('/form-preview')}
          disabled={fields.length === 0}
        >
          Preview Form
        </button>
      </div>
      <FieldList />
      {fields.length > 0 && (
        <div className={styles.footer}>
          <button
            className={styles.clearBtn}
            onClick={clearForm}
          >
            Clear All
          </button>
        </div>
      )}
    </div>
  );
}
