// features/stores/components/forms/FormSection.tsx

import { ReactNode } from 'react';
import { motion, Variants } from 'framer-motion';

interface FormSectionProps {
  title: string;
  children: ReactNode;
  variants?: Variants;
  className?: string;
}

export function FormSection({
  title,
  children,
  variants,
  className = '',
}: FormSectionProps) {
  const defaultVariants: Variants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={variants || defaultVariants}
      className={`space-y-4 ${className}`}
    >
      <h3 className="text-lg font-semibold text-foreground border-b border-border pb-2">
        {title}
      </h3>
      {children}
    </motion.div>
  );
}

export default FormSection;