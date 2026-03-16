import { ColumnDefinition, ColumnConfig } from '../../../../types/column-generator.type';

/**
 * A reusable, generic function to generate an array of column definitions for a table.
 * @param config The configuration object that defines the columns.
 * @returns An array of ColumnDefinition<T> objects ready for rendering.
 */
export function generateReusableColumns<T extends Record<string, unknown>>(
  config: ColumnConfig<T>
): ColumnDefinition<T>[] {
  const {
    headers,
    customRenders = {},
    sortable = {},
    widths = {},
    alignments = {},
    classNames = {},
    prepend = [],
    append = [],
    exclude = [],
    order,
  } = config;

  // Get the keys from the headers object that are not in the exclude list
  let dataKeys = (Object.keys(headers) as (keyof T)[]).filter(
    (key) => !exclude.includes(key)
  );

  // If order is specified, sort the keys accordingly
  if (order && order.length > 0) {
    dataKeys = order.filter((key) => dataKeys.includes(key));
  }

  // Map over the filtered keys to create the core column definitions
  const generatedDataColumns = dataKeys.map((key): ColumnDefinition<T> => {
    const column: ColumnDefinition<T> = {
      key,
      header: headers[key]!,
    };

    // Add custom renderer if provided
    if (customRenders[key]) {
      column.render = customRenders[key] as (value: any, row: T) => React.ReactNode;
    }

    // Add sortable configuration if provided
    if (sortable[key] !== undefined) {
      column.sortable = sortable[key];
    }

    // Add width if provided
    if (widths[key]) {
      column.width = widths[key];
    }

    // Add alignment if provided
    if (alignments[key]) {
      column.align = alignments[key];
    }

    // Add className if provided
    if (classNames[key]) {
      column.className = classNames[key];
    }

    return column;
  });

  // Combine the prepended, generated, and appended columns into the final array
  return [...prepend, ...generatedDataColumns, ...append];
}

/**
 * Helper to create a status badge renderer
 */
export function createStatusBadgeRenderer<T>(
  statusKey: keyof T,
  statusConfig: Record<string, { className: string; label?: string }>
): (value: any, row: T) => React.ReactNode {
  return (value: any) => {
    const config = statusConfig[value] || statusConfig['default'] || {
      className: 'bg-gray-100 text-gray-800',
    };
    
    const displayLabel = config.label || value;
    
    return {
      type: 'badge',
      className: config.className,
      label: displayLabel,
    };
  };
}

/**
 * Helper to create a date formatter renderer
 */
export function createDateRenderer(
  format: 'short' | 'medium' | 'long' | 'full' = 'medium',
  locale: string = 'en-US'
): (value: any) => string {
  const options: Intl.DateTimeFormatOptions = {
    short: { month: 'numeric', day: 'numeric', year: '2-digit' },
    medium: { month: 'short', day: 'numeric', year: 'numeric' },
    long: { month: 'long', day: 'numeric', year: 'numeric' },
    full: { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' },
  }[format];

  return (value: any) => {
    if (!value) return '-';
    const date = new Date(value);
    return date.toLocaleDateString(locale, options);
  };
}

/**
 * Helper to create a currency formatter renderer
 */
export function createCurrencyRenderer(
  currency: string = 'USD',
  locale: string = 'en-US'
): (value: any) => string {
  return (value: any) => {
    if (value === null || value === undefined) return '-';
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
    }).format(Number(value));
  };
}

/**
 * Helper to create a number formatter renderer
 */
export function createNumberRenderer(
  options: Intl.NumberFormatOptions = {},
  locale: string = 'en-US'
): (value: any) => string {
  return (value: any) => {
    if (value === null || value === undefined) return '-';
    return new Intl.NumberFormat(locale, options).format(Number(value));
  };
}

/**
 * Helper to create a truncated text renderer
 */
export function createTruncatedTextRenderer(
  maxLength: number = 50
): (value: any) => string {
  return (value: any) => {
    if (!value) return '-';
    const str = String(value);
    return str.length > maxLength ? `${str.substring(0, maxLength)}...` : str;
  };
}

/**
 * Helper to create a boolean renderer
 */
export function createBooleanRenderer(
  trueLabel: string = 'Yes',
  falseLabel: string = 'No',
  trueClassName: string = 'text-green-600',
  falseClassName: string = 'text-red-600'
): (value: any) => { label: string; className: string } {
  return (value: any) => ({
    label: value ? trueLabel : falseLabel,
    className: value ? trueClassName : falseClassName,
  });
}

/**
 * Helper to create an avatar renderer
 */
export function createAvatarRenderer(
  nameKey: string,
  imageKey?: string
): (value: any, row: any) => { type: 'avatar'; name: string; image?: string } {
  return (_value: any, row: any) => ({
    type: 'avatar',
    name: row[nameKey] || '',
    image: imageKey ? row[imageKey] : undefined,
  });
}

/**
 * Helper to merge column configs
 */
export function mergeColumnConfigs<T extends Record<string, unknown>>(
  ...configs: Partial<ColumnConfig<T>>[]
): ColumnConfig<T> {
  return configs.reduce(
    (merged, config) => ({
      headers: { ...merged.headers, ...config.headers },
      customRenders: { ...merged.customRenders, ...config.customRenders },
      sortable: { ...merged.sortable, ...config.sortable },
      widths: { ...merged.widths, ...config.widths },
      alignments: { ...merged.alignments, ...config.alignments },
      classNames: { ...merged.classNames, ...config.classNames },
      prepend: [...(merged.prepend || []), ...(config.prepend || [])],
      append: [...(merged.append || []), ...(config.append || [])],
      exclude: [...(merged.exclude || []), ...(config.exclude || [])],
      order: config.order || merged.order,
    }),
    {
      headers: {},
      customRenders: {},
      sortable: {},
      widths: {},
      alignments: {},
      classNames: {},
      prepend: [],
      append: [],
      exclude: [],
    } as ColumnConfig<T>
  );
}
