import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { FieldType, FormField } from '../types/formBuilder';

interface FormBuilderState {
  fields: FormField[];
  addField: () => void;
  removeField: (id: string) => void;
  updateFieldLabel: (id: string, label: string) => void;
  updateFieldType: (id: string, type: FieldType) => void;
  updateFieldRequired: (id: string, required: boolean) => void;
  moveFieldUp: (id: string) => void;
  moveFieldDown: (id: string) => void;
  addOption: (fieldId: string) => void;
  removeOption: (fieldId: string, optionId: string) => void;
  updateOption: (
    fieldId: string,
    optionId: string,
    label: string,
    value: string,
  ) => void;
  clearForm: () => void;
}

function updateField(
  fields: FormField[],
  id: string,
  updater: (field: FormField) => FormField,
): FormField[] {
  return fields.map((f) => (f.id === id ? updater(f) : f));
}

export const useFormBuilderStore = create<FormBuilderState>()(
  persist(
    (set) => ({
      fields: [],

      addField: () =>
        set((state) => ({
          fields: [
            ...state.fields,
            {
              id: crypto.randomUUID(),
              label: '',
              type: 'text',
              options: [],
              required: false,
            },
          ],
        })),

      removeField: (id) =>
        set((state) => ({
          fields: state.fields.filter((f) => f.id !== id),
        })),

      updateFieldLabel: (id, label) =>
        set((state) => ({
          fields: updateField(state.fields, id, (f) => ({ ...f, label })),
        })),

      updateFieldType: (id, type) =>
        set((state) => ({
          fields: updateField(state.fields, id, (f) => {
            const needsOptions = type === 'select' || type === 'radio';
            const hadOptions =
              f.type === 'select' || f.type === 'radio';
            return {
              ...f,
              type,
              options:
                needsOptions && !hadOptions
                  ? [
                      {
                        id: crypto.randomUUID(),
                        label: 'Option 1',
                        value: 'option1',
                      },
                    ]
                  : needsOptions
                    ? f.options
                    : [],
            };
          }),
        })),

      updateFieldRequired: (id, required) =>
        set((state) => ({
          fields: updateField(state.fields, id, (f) => ({ ...f, required })),
        })),

      moveFieldUp: (id) =>
        set((state) => {
          const idx = state.fields.findIndex((f) => f.id === id);
          if (idx <= 0) return state;
          const fields = [...state.fields];
          [fields[idx - 1], fields[idx]] = [fields[idx], fields[idx - 1]];
          return { fields };
        }),

      moveFieldDown: (id) =>
        set((state) => {
          const idx = state.fields.findIndex((f) => f.id === id);
          if (idx === -1 || idx >= state.fields.length - 1) return state;
          const fields = [...state.fields];
          [fields[idx], fields[idx + 1]] = [fields[idx + 1], fields[idx]];
          return { fields };
        }),

      addOption: (fieldId) =>
        set((state) => ({
          fields: updateField(state.fields, fieldId, (f) => ({
            ...f,
            options: [
              ...f.options,
              {
                id: crypto.randomUUID(),
                label: `Option ${f.options.length + 1}`,
                value: `option${f.options.length + 1}`,
              },
            ],
          })),
        })),

      removeOption: (fieldId, optionId) =>
        set((state) => ({
          fields: updateField(state.fields, fieldId, (f) => ({
            ...f,
            options: f.options.filter((o) => o.id !== optionId),
          })),
        })),

      updateOption: (fieldId, optionId, label, value) =>
        set((state) => ({
          fields: updateField(state.fields, fieldId, (f) => ({
            ...f,
            options: f.options.map((o) =>
              o.id === optionId ? { ...o, label, value } : o,
            ),
          })),
        })),

      clearForm: () => set({ fields: [] }),
    }),
    { name: 'form-builder' },
  ),
);
