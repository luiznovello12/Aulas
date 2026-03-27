import { PrismaClient } from '@prisma/client';
import {
  RegisterAdminDto,
  LoginAdminDto,
  AuthResponse,
  AppError,
} from '../types';
import { 
  hashPassword, 
  verifyPassword 
} from '../utils/password';
import { 
  generateToken, 
  generateRefreshToken 
} from '../utils/jwt';
import { ERROR_MESSAGES } from '../utils/errorMessages';

const prisma = new PrismaClient();

export class AuthService {
  async registerAdmin(dto: RegisterAdminDto): Promise<AuthResponse> {
    // Validar email único
    const existingAdmin = await prisma.administrador.findUnique({
      where: { email: dto.email },
    });

    if (existingAdmin) {
      throw new AppError(ERROR_MESSAGES.EMAIL_ALREADY_EXISTS, 400);
    }

    // Hash da senha
    const senhaHash = await hashPassword(dto.senha);

    // Criar admin
    const admin = await prisma.administrador.create({
      data: {
        nome: dto.nome,
        email: dto.email,
        senhaHash,
        status: 'ativo',
        ativo: true,
      },
    });

    // Gerar tokens
    const token = generateToken({
      id: admin.id,
      email: admin.email,
      tipo: 'admin',
    });

    const refreshToken = generateRefreshToken({
      id: admin.id,
      email: admin.email,
      tipo: 'admin',
    });

    return {
      token,
      refreshToken,
      admin: {
        id: admin.id,
        nome: admin.nome,
        email: admin.email,
      },
    };
  }

  async loginAdmin(dto: LoginAdminDto): Promise<AuthResponse> {
    // Buscar admin
    const admin = await prisma.administrador.findUnique({
      where: { email: dto.email },
    });

    if (!admin) {
      throw new AppError(ERROR_MESSAGES.INVALID_CREDENTIALS, 401);
    }

    // Validar status
    if (!admin.ativo || admin.status !== 'ativo') {
      throw new AppError(ERROR_MESSAGES.ADMIN_INACTIVE, 403);
    }

    // Verificar senha
    const senhaValida = await verifyPassword(dto.senha, admin.senhaHash);
    if (!senhaValida) {
      throw new AppError(ERROR_MESSAGES.INVALID_CREDENTIALS, 401);
    }

    // Gerar tokens
    const token = generateToken({
      id: admin.id,
      email: admin.email,
      tipo: 'admin',
    });

    const refreshToken = generateRefreshToken({
      id: admin.id,
      email: admin.email,
      tipo: 'admin',
    });

    return {
      token,
      refreshToken,
      admin: {
        id: admin.id,
        nome: admin.nome,
        email: admin.email,
      },
    };
  }
}
