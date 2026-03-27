// Types compartilhados

export interface RegisterAdminDto {
  nome: string;
  email: string;
  senha: string;
}

export interface LoginAdminDto {
  email: string;
  senha: string;
}

export interface AuthResponse {
  token: string;
  refreshToken: string;
  admin: {
    id: number;
    nome: string;
    email: string;
  };
}

export interface CreateAlunoDto {
  nome: string;
  email: string;
  contato?: string;
  idPlano: number;
}

export interface UpdateAlunoDto {
  nome?: string;
  email?: string;
  contato?: string;
  idPlano?: number;
  ativo?: boolean;
}

export interface AlunoResponse {
  id: number;
  nome: string;
  email: string;
  contato?: string;
  idPlano: number;
  ativo: boolean;
  createdAt: string;
}

export interface JwtPayload {
  id: number;
  email: string;
  tipo: 'admin' | 'aluno';
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string>;
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export class AppError extends Error {
  constructor(
    public message: string,
    public statusCode: number = 500,
    public errors?: Record<string, string>
  ) {
    super(message);
    this.name = 'AppError';
  }
}
