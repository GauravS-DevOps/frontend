// features/spare-parts/hooks/useSpareParts.ts

import { useState } from 'react';
import { SparePart, SparePartFormData } from '@/types/spare-parts.types';
import { mockSparePartsService } from '@/mocks/spare-parts.mock.service';
// import { sparePartsService } from '@/services/spare-parts.service'; // Use in production

const USE_MOCK = true; // Toggle between mock and real API

export const useSpareParts = () => {
  const [spareParts, setSpareParts] = useState<SparePart[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const service = USE_MOCK ? mockSparePartsService : mockSparePartsService; // Replace with sparePartsService

  const fetchSpareParts = async (page = 1, limit = 10, filters?: any) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await service.getSpareParts(page, limit, filters);
      if (response.success) {
        setSpareParts(response.data.spare_parts);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to fetch spare parts');
    } finally {
      setIsLoading(false);
    }
  };

  const createSparePart = async (data: SparePartFormData) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await service.createSparePart(data);
      if (response.success && response.data) {
        setSpareParts((prev) => [response.data!, ...prev]);
        return response.data;
      }
    } catch (err: any) {
      setError(err.message || 'Failed to create spare part');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const updateSparePart = async (id: string, data: SparePartFormData) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await service.updateSparePart(id, data);
      if (response.success && response.data) {
        setSpareParts((prev) =>
          prev.map((part) => (part.id === id ? response.data! : part))
        );
        return response.data;
      }
    } catch (err: any) {
      setError(err.message || 'Failed to update spare part');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const deleteSparePart = async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await service.deleteSparePart(id);
      if (response.success) {
        setSpareParts((prev) => prev.filter((part) => part.id !== id));
      }
    } catch (err: any) {
      setError(err.message || 'Failed to delete spare part');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    spareParts,
    isLoading,
    error,
    fetchSpareParts,
    createSparePart,
    updateSparePart,
    deleteSparePart,
  };
};