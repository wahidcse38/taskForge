import { Link, useNavigate } from 'react-router-dom';
import { useFormBuilderStore } from '../store/formBuilderStore';
import FormRenderer from '../components/formBuilder/FormRenderer';
import styles from './FormPreviewPage.module.css';

export default function FormPreviewPage() {
  const fields = useFormBuilderStore((s) => s.fields);
  const navigate = useNavigate();

  if (fields.length === 0) {
    return (
      <div className={styles.empty}>
        <p>No form has been created yet.</p>
        <Link to="/form-builder">Go to Form Builder</Link>
      </div>
    );
  }

  return (
    <div>
      <div className={styles.header}>
        <h1 className={styles.heading}>Form Preview</h1>
        <button
          className={styles.backBtn}
          onClick={() => navigate('/form-builder')}
        >
          Back to Editor
        </button>
      </div>
      <FormRenderer fields={fields} />
    </div>
  );
}
