import * as React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Button } from './button';
import dayjs, { Dayjs } from 'dayjs';

export interface CalendarProps {
  mode?: 'single';
  selected?: Date;
  onSelect?: (date: Date | undefined) => void;
  disabled?: (date: Date) => boolean;
  className?: string;
  initialFocus?: boolean;
}

function Calendar({
  selected,
  onSelect,
  disabled,
  className,
}: CalendarProps) {
  const [currentMonth, setCurrentMonth] = React.useState<Dayjs>(
    dayjs(selected ?? undefined)
  );

  const monthStart = currentMonth.startOf('month');
  const monthEnd = currentMonth.endOf('month');
  const startDate = monthStart.startOf('week');
  const endDate = monthEnd.endOf('week');

  const days: Dayjs[] = [];
  let day = startDate;
  while (day.isBefore(endDate) || day.isSame(endDate, 'day')) {
    days.push(day);
    day = day.add(1, 'day');
  }

  const weeks: Dayjs[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  const handlePrevMonth = () => setCurrentMonth(currentMonth.subtract(1, 'month'));
  const handleNextMonth = () => setCurrentMonth(currentMonth.add(1, 'month'));

  const today = dayjs();

  return (
    <div className={cn('p-3', className)}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <Button
          variant="outline"
          size="icon"
          className="h-7 w-7"
          onClick={handlePrevMonth}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <h2 className="text-sm font-semibold text-foreground">
          {currentMonth.format('MMMM YYYY')}
        </h2>
        <Button
          variant="outline"
          size="icon"
          className="h-7 w-7"
          onClick={handleNextMonth}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Day names */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((dayName) => (
          <div
            key={dayName}
            className="text-center text-xs font-medium text-muted-foreground py-1"
          >
            {dayName}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {weeks.map((week, weekIndex) =>
          week.map((dayDate, dayIndex) => {
            const nativeDate = dayDate.toDate();
            const isSelected = selected && dayDate.isSame(selected, 'day');
            const isCurrentMonth = dayDate.isSame(currentMonth, 'month');
            const isTodayDate = dayDate.isSame(today, 'day');
            const isDisabled = disabled ? disabled(nativeDate) : false;

            return (
              <button
                key={`${weekIndex}-${dayIndex}`}
                onClick={() => !isDisabled && onSelect?.(nativeDate)}
                disabled={isDisabled}
                className={cn(
                  'h-8 w-8 rounded-md text-sm font-medium transition-colors',
                  'hover:bg-muted focus:outline-none focus:ring-2 focus:ring-ring',
                  !isCurrentMonth && 'text-muted-foreground/50',
                  isCurrentMonth && 'text-foreground',
                  isTodayDate && !isSelected && 'bg-accent text-accent-foreground',
                  isSelected && 'bg-primary text-primary-foreground hover:bg-primary/90',
                  isDisabled && 'opacity-50 cursor-not-allowed'
                )}
              >
                {dayDate.date()}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}

Calendar.displayName = 'Calendar';

export { Calendar };