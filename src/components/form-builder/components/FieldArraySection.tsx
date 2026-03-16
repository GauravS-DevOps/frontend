import { useEffect, useState } from 'react';
import {
  FieldValues,
  UseFormReturn,
  useFieldArray,
  Path,
} from 'react-hook-form';
import { motion } from 'framer-motion';
import { Plus, Trash2 } from 'lucide-react';

import type { FormField } from '../types/field.types';
import type { FieldArraySectionConfig } from '../types/layout.types';
import { DynamicFormField } from './DynamicFormField';

interface FieldArraySectionProps<T extends FieldValues> {
  section: FieldArraySectionConfig<T>;
  form: UseFormReturn<T>;
  fieldConfigMap: Map<string, FormField<T>>;
}

export const FieldArraySection = <T extends FieldValues>({
  section,
  form,
  fieldConfigMap,
}: FieldArraySectionProps<T>) => {
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: section.name as any,
  });

  const [isAppending, setIsAppending] = useState(false);

  const itemFieldConfigs = section.fields
    .map((name) => fieldConfigMap.get(name))
    .filter((f): f is FormField<T> => !!f);

  // Auto-add first item on mount
  useEffect(() => {
    const minItems = section.minItems ?? 1;
    if (fields.length < minItems) {
      append(section.defaultItem, { shouldFocus: false });
    }
  }, []);

  const handleAppend = async () => {
    // Respect max items
    if (section.maxItems && fields.length >= section.maxItems) return;

    setIsAppending(true);

    if (fields.length > 0 && section.itemValidationSchema) {
      const lastIndex = fields.length - 1;
      const allValues = form.getValues();
      const lastItemData = (allValues[section.name as keyof T] as any[])?.[lastIndex];

      if (lastItemData) {
        const result = section.itemValidationSchema.safeParse(lastItemData);

        if (!result.success) {
          result.error.issues.forEach((issue) => {
            const fieldName = issue.path.join('.');
            const fullPath = `${section.name}.${lastIndex}.${fieldName}` as Path<T>;
            form.setError(fullPath, {
              type: 'manual',
              message: issue.message,
            });
          });
          setIsAppending(false);
          return;
        }

        // Clear old errors on success
        itemFieldConfigs.forEach((config) => {
          const path = `${section.name}.${lastIndex}.${config.name.toString().split('.').pop()}` as Path<T>;
          form.clearErrors(path);
        });
      }
    }

    append(section.defaultItem);
    setIsAppending(false);
  };

  const canRemove = fields.length > (section.minItems ?? 1);
  const canAdd = !section.maxItems || fields.length < section.maxItems;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: section.animation?.delay ?? 0 }}
      className="bg-white p-4 rounded-lg border border-gray-200 space-y-4"
    >
      <div className="flex items-center justify-between">
        <h6 className="text-sm font-bold text-orange-500 uppercase">
          {section.title}
        </h6>
        {canAdd && (
          <motion.button
            type="button"
            onClick={handleAppend}
            disabled={isAppending}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="text-orange-500 font-medium rounded-lg transition-colors text-sm disabled:opacity-50 flex items-center gap-1"
          >
            <Plus size={16} />
            <span>{isAppending ? 'Validating...' : section.addButtonText}</span>
          </motion.button>
        )}
      </div>

      {fields.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="p-4 border rounded-md relative space-y-4 bg-gray-50/50"
        >
          <div className="flex justify-between items-center mb-2">
            <h4 className="font-semibold text-gray-700">
              {`${section.itemTitlePrefix} #${index + 1}`}
            </h4>
            {canRemove && (
              <motion.button
                type="button"
                onClick={() => remove(index)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="text-red-500 hover:text-red-700 p-1 rounded-full hover:bg-red-100"
              >
                <Trash2 size={18} />
              </motion.button>
            )}
          </div>
          <div className={`${section.layout?.classNames || 'grid grid-cols-1'} gap-4`}>
            {itemFieldConfigs.map((config) => (
              <DynamicFormField
                key={`${item.id}-${config.name}`}
                control={form.control}
                config={{
                  ...config,
                  name: `${section.name}.${index}.${config.name.toString().split('.').pop()}` as Path<T>,
                }}
              />
            ))}
          </div>
        </motion.div>
      ))}

      {fields.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No items yet. Click "{section.addButtonText}" to add one.
        </div>
      )}
    </motion.div>
  );
};
