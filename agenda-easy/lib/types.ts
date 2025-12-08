
// Tipo simplificado do Usuário retornado no Token/Login
export type User = {
  id: number;
  nome: string;
  email: string;
  tipo: 'cliente' | 'admin';
};

// Dados de Login e Registro
export type AuthResponse = {
  token: string;
  user: User;
};

// Modelo de Serviço
export type Service = {
  id: number;
  nome: string;
  descricao: string;
  duracao: number; // em minutos
  preco: number;
  profissionalId: number;
  profissional: {
    id: number;
    nome: string;
  };
};

// Modelo de Horário
export type Schedule = {
  id: number;
  data: string; // Ex: "2025-12-30"
  hora: string; // Ex: "10:00:00"
  status: 'disponível' | 'reservado';
  serviceId: number;
  service: Service;
};

// Modelo de Reserva
export type Reservation = {
  id: number;
  status: 'pendente' | 'aprovada' | 'cancelada';
  motivoRecusa: string | null;
  userId: number;
  scheduleId: number;
  cliente: User;
  schedule: Schedule;
};

// Dados de formulário para Login
export type LoginData = {
  email: string;
  senha: string;
};

// Dados de formulário para Registro
export type RegisterData = LoginData & {
  nome: string;
  tipo: 'cliente' | 'admin'; // Embora o cliente só use 'cliente'
};