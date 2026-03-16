import React from 'react';
import { Button } from '../../button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../select';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react';
import { PaginationData } from '../../../../types/table.types';

interface TablePaginationProps {
  pagination: PaginationData;
  onPageChange: (page: number, items_per_page: number) => void;
  cy_id: string;
  itemsPerPageOptions?: number[];
  showInfo?: boolean;
  showPageNumbers?: boolean;
  maxPageButtons?: number;
}

export function TablePagination({
  pagination,
  onPageChange,
  cy_id,
  itemsPerPageOptions = [10, 20, 50, 100],
  showInfo = true,
  showPageNumbers = true,
  maxPageButtons = 5,
}: TablePaginationProps) {
  
  const { page, items_per_page, total_records, total_pages } = pagination;

  const startRecord = total_records === 0 ? 0 : (page - 1) * items_per_page + 1;
  const endRecord = Math.min(page * items_per_page, total_records);

  const handleItemsPerPageChange = (value: string) => {
    const newItemsPerPage = parseInt(value, 10);
    onPageChange(1, newItemsPerPage);
  };

  const getPageNumbers = (): (number | string)[] => {
    const pages: (number | string)[] = [];

    if (total_pages <= maxPageButtons) {
      for (let i = 1; i <= total_pages; i++) {
        pages.push(i);
      }
    } else {
      const halfRange = Math.floor(maxPageButtons / 2);

      if (page <= halfRange + 1) {
        for (let i = 1; i <= maxPageButtons - 1; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(total_pages);
      } else if (page >= total_pages - halfRange) {
        pages.push(1);
        pages.push('...');
        for (let i = total_pages - maxPageButtons + 2; i <= total_pages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = page - 1; i <= page + 1; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(total_pages);
      }
    }

    return pages;
  };

  if (total_pages <= 1 && total_records <= items_per_page) {
    return null;
  }

  return (
    <div
      className="flex flex-col sm:flex-row items-center justify-between gap-4 px-2 py-3"
      data-cy-id={`${cy_id}-pagination`}
    >
      {showInfo && (
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-700 dark:text-gray-300" data-cy-id={`${cy_id}-pagination-info`}>
            Showing <span className="font-medium">{startRecord}</span> to{' '}
            <span className="font-medium">{endRecord}</span> of{' '}
            <span className="font-medium">{total_records}</span> results
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-700 dark:text-gray-300">Rows per page:</span>
            <Select
              value={items_per_page.toString()}
              onValueChange={handleItemsPerPageChange}
            >
              <SelectTrigger
                className="h-8 w-[70px]"
                data-cy-id={`${cy_id}-items-per-page-select`}
              >
                <SelectValue placeholder={items_per_page.toString()} />
              </SelectTrigger>
              <SelectContent>
                {itemsPerPageOptions.map((option) => (
                  <SelectItem
                    key={option}
                    value={option.toString()}
                    data-cy-id={`${cy_id}-items-per-page-option-${option}`}
                  >
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      )}

      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          size="icon"
          onClick={() => onPageChange(1, items_per_page)}
          disabled={page === 1}
          className="h-8 w-8"
          data-cy-id={`${cy_id}-pagination-first`}
        >
          <ChevronsLeft className="h-4 w-4" />
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={() => onPageChange(page - 1, items_per_page)}
          disabled={page === 1}
          className="h-8 w-8"
          data-cy-id={`${cy_id}-pagination-prev`}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        {showPageNumbers &&
          getPageNumbers().map((pageNum, index) => (
            <Button
              key={index}
              variant={pageNum === page ? 'default' : 'outline'}
              size="icon"
              onClick={() =>
                typeof pageNum === 'number' && onPageChange(pageNum, items_per_page)
              }
              disabled={pageNum === '...'}
              className="h-8 w-8 min-w-8"
              data-cy-id={`${cy_id}-pagination-page-${pageNum}`}
            >
              {pageNum}
            </Button>
          ))}

        <Button
          variant="outline"
          size="icon"
          onClick={() => onPageChange(page + 1, items_per_page)}
          disabled={page === total_pages}
          className="h-8 w-8"
          data-cy-id={`${cy_id}-pagination-next`}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={() => onPageChange(total_pages, items_per_page)}
          disabled={page === total_pages}
          className="h-8 w-8"
          data-cy-id={`${cy_id}-pagination-last`}
        >
          <ChevronsRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

export default TablePagination;
