import dayjs from '@/lib/dayjs';

export const formatDate = (date: string | Date, format = 'DD MMM YYYY'): string => {
  return dayjs(date).format(format);
};

export const formatDateTime = (date: string | Date, format = 'DD MMM YYYY HH:mm'): string => {
  return dayjs(date).format(format);
};

export const formatRelativeTime = (date: string | Date): string => {
  return dayjs(date).fromNow();
};

export const isOverdue = (dueDate: string | Date): boolean => {
  return dayjs(dueDate).isBefore(dayjs(), 'day');
};

export const isToday = (date: string | Date): boolean => {
  return dayjs(date).isSame(dayjs(), 'day');
};