// src/hooks/useServiceStore.ts
import { create } from 'zustand';
import api from '@/lib/api';
import { Service } from '@/lib/types';
import { toast } from 'sonner';

// Define o formato do estado e das ações (funções)
interface ServiceStore {
  services: Service[];
  isLoading: boolean;
  error: string | null;
  fetchServices: () => Promise<void>;
}

export const useServiceStore = create<ServiceStore>((set) => ({
  services: [],
  isLoading: false,
  error: null,

  fetchServices: async () => {
    set({ isLoading: true, error: null });
    try {
      // Sua API deve ter um endpoint como /services ou /servicos
      const response = await api.get<Service[]>('/services');
      set({ services: response.data, isLoading: false });
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Falha ao carregar serviços.';
      toast.error(errorMessage);
      set({ error: errorMessage, isLoading: false, services: [] });
    }
  },
}));