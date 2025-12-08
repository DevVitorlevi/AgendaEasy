import axios, { AxiosInstance, AxiosError } from 'axios';
import { toast } from 'sonner';

// URL da sua API no Railway
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Interceptor para adicionar o Token JWT a cada requisição
api.interceptors.request.use(
  (config) => {
    // Acessa o token do Local Storage
    const token = localStorage.getItem('token');

    if (token) {
      // Adiciona o token no cabeçalho Authorization no formato esperado pelo seu backend
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para lidar com erros de resposta, especialmente 401
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error: AxiosError) => {
    // Verifica se é um erro de resposta da API
    if (error.response) {
      const status = error.response.status;
      const message = (error.response.data as { mensagem?: string })?.mensagem || 'Ocorreu um erro na requisição.';

      if (status === 401 || status === 403) {
        // Token inválido, expirado ou acesso negado.

        // 1. Limpa o token localmente (simula o logout)
        localStorage.removeItem('token');
        localStorage.removeItem('user');

        // 2. Notifica o usuário
        toast.error("Sessão expirada ou acesso não autorizado. Faça login novamente.");

        // 3. Redireciona para a tela de login
        if (typeof window !== 'undefined') {
          // O window.location.href é usado aqui porque é fora de um componente/hook do Next.js
          window.location.href = '/login';
        }
      } else if (message) {
        // Exibe outras mensagens de erro do backend (ex: "Email já cadastrado")
        toast.error(message);
      }
    } else if (error.request) {
      // Erro de rede (servidor não respondeu)
      toast.error("Erro de conexão. Verifique sua rede ou se a API está online.");
    }

    return Promise.reject(error);
  }
);

export default api;