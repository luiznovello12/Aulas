import { PrismaClient } from '@prisma/client';
import {
  CreateAlunoDto,
  UpdateAlunoDto,
  AlunoResponse,
  AppError,
  PaginatedResponse,
} from '../types';
import { hashPassword } from '../utils/password';
import { ERROR_MESSAGES } from '../utils/errorMessages';

const prisma = new PrismaClient();

export class AlunoService {
  async criar(dto: CreateAlunoDto, adminId: number): Promise<AlunoResponse> {
    // Validar email único
    const existingAluno = await prisma.aluno.findUnique({
      where: { email: dto.email },
    });

    if (existingAluno) {
      throw new AppError(ERROR_MESSAGES.ALUNO_EMAIL_EXISTS, 400);
    }

    // Validar plano existe
    const plano = await prisma.plano.findUnique({
      where: { id: dto.idPlano },
    });

    if (!plano) {
      throw new AppError('Plano não encontrado', 404);
    }

    // Criar aluno
    const aluno = await prisma.aluno.create({
      data: {
        nome: dto.nome,
        email: dto.email,
        contato: dto.contato,
        idPlano: dto.idPlano,
        ativo: true,
      },
    });

    // Criar saldo inicial para o período
    const agora = new Date();
    const periodoInicio = new Date(agora.getFullYear(), agora.getMonth(), 1);
    const periodoFim = new Date(agora.getFullYear(), agora.getMonth() + 1, 0);

    await prisma.saldo.create({
      data: {
        idAluno: aluno.id,
        idPlano: dto.idPlano,
        aulasTotal: plano.qtdAulas,
        aulasUsadas: 0,
        periodoInicio,
        periodoFim,
        ativo: true,
      },
    });

    return this.formatAlunoResponse(aluno);
  }

  async listar(
    page: number = 1,
    limit: number = 10
  ): Promise<PaginatedResponse<AlunoResponse>> {
    const skip = (page - 1) * limit;

    const [alunos, total] = await Promise.all([
      prisma.aluno.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.aluno.count(),
    ]);

    return {
      data: alunos.map((a) => this.formatAlunoResponse(a)),
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    };
  }

  async obterPorId(id: number): Promise<AlunoResponse> {
    const aluno = await prisma.aluno.findUnique({
      where: { id },
    });

    if (!aluno) {
      throw new AppError(ERROR_MESSAGES.ALUNO_NOT_FOUND, 404);
    }

    return this.formatAlunoResponse(aluno);
  }

  async atualizar(
    id: number,
    dto: UpdateAlunoDto
  ): Promise<AlunoResponse> {
    // Validar se aluno existe
    const aluno = await prisma.aluno.findUnique({
      where: { id },
    });

    if (!aluno) {
      throw new AppError(ERROR_MESSAGES.ALUNO_NOT_FOUND, 404);
    }

    // Validar email se atualizado
    if (dto.email && dto.email !== aluno.email) {
      const existeEmail = await prisma.aluno.findUnique({
        where: { email: dto.email },
      });
      if (existeEmail) {
        throw new AppError(ERROR_MESSAGES.ALUNO_EMAIL_EXISTS, 400);
      }
    }

    // Validar plano se atualizado
    if (dto.idPlano) {
      const plano = await prisma.plano.findUnique({
        where: { id: dto.idPlano },
      });
      if (!plano) {
        throw new AppError('Plano não encontrado', 404);
      }
    }

    const alunoAtualizado = await prisma.aluno.update({
      where: { id },
      data: {
        nome: dto.nome,
        email: dto.email,
        contato: dto.contato,
        idPlano: dto.idPlano,
        ativo: dto.ativo,
      },
    });

    return this.formatAlunoResponse(alunoAtualizado);
  }

  async deletar(id: number): Promise<void> {
    const aluno = await prisma.aluno.findUnique({
      where: { id },
    });

    if (!aluno) {
      throw new AppError(ERROR_MESSAGES.ALUNO_NOT_FOUND, 404);
    }

    // Soft delete
    await prisma.aluno.update({
      where: { id },
      data: { ativo: false },
    });
  }

  private formatAlunoResponse(aluno: any): AlunoResponse {
    return {
      id: aluno.id,
      nome: aluno.nome,
      email: aluno.email,
      contato: aluno.contato,
      idPlano: aluno.idPlano,
      ativo: aluno.ativo,
      createdAt: aluno.createdAt.toISOString(),
    };
  }
}
