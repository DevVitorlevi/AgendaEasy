export type UserType = "cliente" | "admin";

export interface User {
  id: number;
  nome: string;
  email?: string;
  tipo: UserType;
}

export interface RegisterInput {
  nome: string;
  email: string;
  senha: string;
}

export interface LoginInput {
  email: string;
  senha: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface ProfessionalRef {
  id: number;
  nome: string;
}

export interface Service {
  id: number;
  nome: string;
  descricao: string | null;
  duracao: number;
  preco: string | number;
  profissionalId: number;
  profissional?: ProfessionalRef;
}

export interface ServiceInput {
  nome: string;
  descricao: string;
  duracao: number;
  preco: number;
  profissionalId: number;
}

export type ScheduleStatus = "disponível" | "reservado";

export interface Schedule {
  id: number;
  data: string;
  hora: string;
  status: ScheduleStatus;
  serviceId: number;
  service?: Service;
}

export interface ScheduleInput {
  data: string;
  hora: string;
  serviceId: number;
}

export type ReservationStatus = "pendente" | "aprovada" | "cancelada";

export interface Reservation {
  id: number;
  status: ReservationStatus;
  motivoRecusa: string | null;
  clienteNome: string;
  clienteEmail: string;
  cancelToken: string;
  scheduleId: number;
  Schedule?: Schedule;
  createdAt: string;
  updatedAt: string;
}

export interface ReservationCreateInput {
  scheduleId: number;
  clienteNome: string;
  clienteEmail: string;
}

export interface ReservationUpdateInput {
  status: ReservationStatus;
  motivoRecusa?: string;
}

export interface ApiErrorResponse {
  message: string;
}

export interface Paginated {
  total: number;
  page: number;
  totalPages: number;
}

export type ServicesPage = Paginated & { services: Service[] };
export type SchedulesPage = Paginated & { horarios: Schedule[] };
export type ReservationsPage = Paginated & { reservas: Reservation[] };
