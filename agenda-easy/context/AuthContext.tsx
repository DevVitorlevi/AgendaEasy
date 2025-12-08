'use client'
import api from '@/lib/api';
import { AuthResponse, LoginData, RegisterData, User } from '@/lib/types';
import { jwtDecode } from 'jwt-decode';
import { useRouter } from 'next/navigation';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { toast } from 'sonner';

// Definição da Interface do Contexto
interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isLoggedIn: boolean;
  login: (data: LoginData) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

//Provider do Contexto
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const isLoggedIn = !!user && !!token;
  const isAdmin = user?.tipo === 'admin';

  // Função para salvar dados no estado e no LocalStorage
  const saveAuthData = (token: string, user: User) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setToken(token);
    setUser(user);
    toast.success(`Bem-vindo(a), ${user.nome}!`);
  };

  // Função de Logout
  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setToken(null);
    toast.info("Você foi desconectado(a).");
    router.push('/login');
  }, [router]);

  // Efeito para carregar dados do LocalStorage ao iniciar
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (storedToken && storedUser) {
      try {
        const decoded: any = jwtDecode(storedToken);
        const userObj: User = JSON.parse(storedUser);

        // Verifica se o token expirou
        if (decoded.exp * 1000 < Date.now()) {
          logout();
        } else {
          // Se o token for válido, carrega o estado
          setToken(storedToken);
          setUser(userObj);

          // Redireciona usuários logados para a área apropriada
          const path = userObj.tipo === 'admin' ? '/admin/dashboard' : '/agenda';
          // Evita redirecionar se já estiver na página de login/registro
          if (!window.location.pathname.includes('login') && !window.location.pathname.includes('register')) {
            router.push(path);
          }
        }
      } catch (error) {
        // Erro ao decodificar/parsear, força logout
        logout();
      }
    }
    setIsLoading(false);
  }, [logout, router]);

  // Função de Login
  const login = async (data: LoginData) => {
    setIsLoading(true);
    try {
      console.log('🔐 Tentando login com:', { email: data.email });

      // Mapear campos PT -> EN para o backend
      const payload = {
        email: data.email,
        password: data.password || data.senha  // Aceita 'password' ou 'senha'
      };

      console.log('📤 Payload enviado para API:', payload);

      const response = await api.post<AuthResponse>('/auth/login', payload);

      console.log('✅ Login bem-sucedido:', response.data);

      saveAuthData(response.data.token, response.data.user);

      // Redirecionamento após o login
      const path = response.data.user.tipo === 'admin' ? '/admin/dashboard' : '/agenda';
      router.push(path);

    } catch (error: any) {
      console.error('❌ Erro no login:', error);

      if (error.response) {
        console.error('📥 Resposta do servidor:', {
          status: error.response.status,
          data: error.response.data
        });

        // Exibir mensagem de erro específica do backend
        const errorMessage = error.response.data?.message ||
          error.response.data?.error ||
          'Erro ao fazer login';
        toast.error(errorMessage);
      } else if (error.request) {
        toast.error('Servidor não respondeu. Verifique se o backend está rodando.');
      } else {
        toast.error('Erro ao processar requisição');
      }

      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Função de Registro
  const register = async (data: RegisterData) => {
    setIsLoading(true);
    try {
      console.log('📝 Dados recebidos no register (AuthContext):', data);

      // CORREÇÃO: Mapear campos PT -> EN para o backend
      const payload = {
        name: data.name || data.nome,      // Aceita 'name' ou 'nome'
        email: data.email,
        password: data.password || data.senha, // Aceita 'password' ou 'senha'
        tipo: data.tipo || 'cliente'       // Usa o tipo fornecido ou default 'cliente'
      };

      console.log('📤 Payload enviado para API:', payload);

      const response = await api.post<AuthResponse>('/auth/register', payload);

      console.log('✅ Registro bem-sucedido:', response.data);

      saveAuthData(response.data.token, response.data.user);
      router.push('/agenda');

    } catch (error: any) {
      console.error('❌ Erro no registro:', error);

      if (error.response) {
        console.error('📥 Resposta do servidor:', {
          status: error.response.status,
          data: error.response.data
        });

        // Exibir mensagem de erro específica do backend
        const errorMessage = error.response.data?.message ||
          error.response.data?.error ||
          'Erro ao criar conta';
        toast.error(errorMessage);
      } else if (error.request) {
        console.error('📡 Nenhuma resposta recebida:', error.request);
        toast.error('Servidor não respondeu. Verifique se o backend está rodando.');
      } else {
        console.error('⚠️ Erro na configuração:', error.message);
        toast.error('Erro ao processar requisição');
      }

      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Disponibiliza o Contexto
  const value = {
    user,
    token,
    isLoading,
    isLoggedIn,
    login,
    register,
    logout,
    isAdmin,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

//  Custom Hook (useAuth)
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};