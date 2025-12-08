// lib/types.ts

export interface User {
  id: number;
  nome: string;
  email: string;
  tipo: 'cliente' | 'admin';
  createdAt?: string;
  updatedAt?: string;
}

// LoginData aceita tanto PT quanto EN
export interface LoginData {
  email: string;
  // Campos em português (do formulário)
  senha?: string;
  // Campos em inglês (do backend)
  password?: string;
}

// RegisterData agora aceita tanto PT quanto EN
export interface RegisterData {
  // Campos em português (do formulário)
  nome?: string;
  senha?: string;

  // Campos em inglês (do backend)
  name?: string;
  password?: string;

  // Campos obrigatórios
  email: string;
  tipo?: 'cliente' | 'admin';
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface Servico {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  duracao: number; // em minutos
  imagem?: string;
  ativo: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface Agendamento {
  id: number;
  clienteId: number;
  servicoId: number;
  dataHora: string;
  status: 'pendente' | 'confirmado' | 'cancelado' | 'concluido';
  observacoes?: string;
  cliente?: User;
  servico?: Servico;
  createdAt?: string;
  updatedAt?: string;
}