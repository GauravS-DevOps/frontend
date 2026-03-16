import { Store, StoreFormData } from '@/types/store.types';
import { ApiResponse } from '@/types/common.types';

/**
 * Store Service
 */
export const storeService = {
  async getStores(): Promise<ApiResponse<Store[]>> {
    throw new Error('Not implemented - use mock service');
  },

  async getStoreById(id: string): Promise<ApiResponse<Store>> {
    throw new Error('Not implemented - use mock service');
  },

  async createStore(data: StoreFormData): Promise<ApiResponse<Store>> {
    throw new Error('Not implemented - use mock service');
  },

  async updateStore(id: string, data: StoreFormData): Promise<ApiResponse<Store>> {
    throw new Error('Not implemented - use mock service');
  },

  async deleteStore(id: string): Promise<ApiResponse<null>> {
    throw new Error('Not implemented - use mock service');
  },
};