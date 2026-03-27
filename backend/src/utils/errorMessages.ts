export const ERROR_MESSAGES = {
  // Auth
  INVALID_CREDENTIALS: 'Email ou senha inválidos',
  EMAIL_ALREADY_EXISTS: 'Email já cadastrado',
  ADMIN_NOT_FOUND: 'Administrador não encontrado',
  ADMIN_INACTIVE: 'Administrador inativo',
  UNAUTHORIZED: 'Não autorizado',
  TOKEN_INVALID: 'Token inválido ou expirado',

  // Aluno
  ALUNO_NOT_FOUND: 'Aluno não encontrado',
  ALUNO_EMAIL_EXISTS: 'Email do aluno já cadastrado',
  ALUNO_INACTIVE: 'Aluno inativo',

  // Horario
  HORARIO_NOT_FOUND: 'Horário não encontrado',
  NO_VAGAS_AVAILABLE: 'Sem vagas disponíveis',

  // Agendamento
  AGENDAMENTO_NOT_FOUND: 'Agendamento não encontrado',
  AGENDAMENTO_CONFLICT: 'Aluno já tem aula marcada nesse horário',
  INSUFFICIENT_SALDO: 'Saldo insuficiente de aulas',
  SALDO_NOT_FOUND: 'Saldo não encontrado',

  // Validação
  INVALID_INPUT: 'Dados de entrada inválidos',
  MISSING_REQUIRED_FIELD: 'Campo obrigatório faltando',

  // Server
  INTERNAL_ERROR: 'Erro interno do servidor',
};

export const success = (message: string, data?: any) => {
  return {
    success: true,
    message,
    ...(data && { data }),
  };
};

export const error = (message: string, errors?: Record<string, string>) => {
  return {
    success: false,
    message,
    ...(errors && { errors }),
  };
};
