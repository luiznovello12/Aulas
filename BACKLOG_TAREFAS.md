# Backlog de Tarefas - Sistema de Horarios

## Como usar
Marque `[x]` quando a tarefa estiver completa. Cada US tem subtarefas técnicas que devem ser implementadas em sequência.

---

## FASE 1 - MVP Operacional

### US-01: Autenticação de Admin (P1)
**Status:** [ ] TODO | [ ] IN PROGRESS | [ ] DONE

Objetivo: Admin se autentica no sistema.

Subtarefas:
- [ ] Criar modelo de dados para Admin (tabela/coleção)
- [ ] Implementar endpoint POST /auth/register (cadastro de admin)
- [ ] Implementar endpoint POST /auth/login (login com validação)
- [ ] Implementar middleware de autenticação (JWT/Session)
- [ ] Bloquear admin inativo de acessar funcionalidades
- [ ] Criar tela de login (UI)
- [ ] Criar tela de cadastro admin (UI)
- [ ] Testar fluxo completo: cadastro → login → acesso bloqueado para inativo

Critério de Aceite:
- [ ] Email único no sistema
- [ ] Senha armazenada com hash
- [ ] Token retornado ao login válido
- [ ] Credenciais inválidas geram erro 401

---

### US-02: Cadastro de Aluno (P1)
**Status:** [ ] TODO | [ ] IN PROGRESS | [ ] DONE

Objetivo: Admin cadastra alunos com plano e limite de aulas.

Subtarefas:
- [ ] Criar modelo de dados para Aluno
- [ ] Criar modelo de dados para Plano (ex: 4, 8, 12 aulas/mês)
- [ ] Criar modelo de Saldo (aluno + período + aulas consumidas)
- [ ] Implementar endpoint POST /admin/alunos (criar aluno)
- [ ] Implementar endpoint GET /admin/alunos (listar alunos)
- [ ] Implementar endpoint PUT /admin/alunos/:id (editar aluno)
- [ ] Validar email único do aluno
- [ ] Inicializar saldo ao cadastrar aluno
- [ ] Criar tela de cadastro de aluno (UI)
- [ ] Criar tela de listagem de alunos (UI)
- [ ] Testar: cadastro completo → saldo criado → aluno ativo

Critério de Aceite:
- [ ] Aluno criado com dados obrigatórios
- [ ] Saldo inicializado com limite do plano
- [ ] Aluno apto para agendamento após cadastro

---

### US-03: Cadastro de Horarios (P1)
**Status:** [ ] TODO | [ ] IN PROGRESS | [ ] DONE

Objetivo: Admin cria horários de 1 hora com capacidade.

Subtarefas:
- [ ] Criar modelo de dados para Horario (data, hora_inicio, duracao, capacidade)
- [ ] Implementar endpoint POST /admin/horarios (criar horário)
- [ ] Implementar endpoint GET /admin/horarios (listar horários)
- [ ] Implementar endpoint DELETE /admin/horarios/:id (remover horário)
- [ ] Validar duração fixa de 60 minutos
- [ ] Validar capacidade > 0
- [ ] Calcular vagas automáticas (capacidade - agendados)
- [ ] Criar tela de cadastro de horário (UI - calendario/form)
- [ ] Criar tela de listagem de horários com status (UI)
- [ ] Testar: criar horário → vagas = capacidade → impossível criar dois horários no mesmo slot

Critério de Aceite:
- [ ] Horário criado com data, hora, duração de 60min e capacidade
- [ ] Horário aparece como disponível enquanto houver vaga

---

### US-04: Visualizar Horarios Disponíveis (P1)
**Status:** [ ] TODO | [ ] IN PROGRESS | [ ] DONE

Objetivo: Aluno visualiza horários com vagas para agendar.

Subtarefas:
- [ ] Implementar endpoint GET /aluno/horarios (listar horários futuros com vagas)
- [ ] Filtrar apenas horários com vaga > 0
- [ ] Retornar: data, hora, capacidade, ocupação, vagas_restantes
- [ ] Ordenar por data/hora
- [ ] Criar tela de listagem de horários disponíveis (UI)
- [ ] Testar: listar horários → filtrar por vaga → dados corretos

Critério de Aceite:
- [ ] Listar apenas horários futuros
- [ ] Exibir ocupação e vagas restantes
- [ ] Horário lotado não aparece (ou aparece cinza/desabilitado)

---

### US-05: Agendar Aula (P1)
**Status:** [ ] TODO | [ ] IN PROGRESS | [ ] DONE

Objetivo: Aluno agenda aula validando saldo, conflito e capacidade.

Subtarefas:
- [ ] Criar modelo de dados para Agendamento (aluno, horario, data_agendamento, status)
- [ ] Implementar endpoint POST /aluno/agendamentos (criar agendamento)
- [ ] Validar: saldo > 0 do aluno
- [ ] Validar: aluno não tem conflito de horário nesse slot
- [ ] Validar: horário tem vaga disponível
- [ ] Validar: usar transação no banco para evitar race condition
- [ ] Decrementar saldo do aluno ao agendar
- [ ] Incrementar ocupação do horário
- [ ] Retornar confirmação com détalhes do agendamento
- [ ] Criar tela de agendamento (UI - confirmação antes de finalizador)
- [ ] Testar: agendar → validações bloqueiam corretamente → saldo reduz

Critério de Aceite:
- [ ] Bloqueio: conflito de horário do aluno
- [ ] Bloqueio: limite contratado atingido
- [ ] Bloqueio: sem vaga
- [ ] Confirmação quando todas as validações passam

---

### US-06: Cancelar Aula (P1)
**Status:** [ ] TODO | [ ] IN PROGRESS | [ ] DONE

Objetivo: Aluno cancela aula e libera vaga para outro.

Subtarefas:
- [ ] Implementar endpoint DELETE /aluno/agendamentos/:id (cancelar agendamento)
- [ ] Criar modelo de Cancelamento (log com timestamp, quem cancelou)
- [ ] Alterar status de agendamento para 'cancelado'
- [ ] Liberar vaga no horário (incrementar vagas_restantes)
- [ ] Recuperar aula do saldo do aluno
- [ ] Registrar em log de cancelamento
- [ ] Criar tela de cancelamento (UI - confirmar antes)
- [ ] Testar: cancelar → vaga reaparece → outro aluno consegue agendar mesma vaga

Critério de Aceite:
- [ ] Cancelamento altera status do agendamento
- [ ] Vaga retorna para disponibilidade imediatamente
- [ ] Saldo recuperado

---

### US-07: Realocar Vaga (P1)
**Status:** [ ] TODO | [ ] IN PROGRESS | [ ] DONE

Objetivo: Admin aloca vagas liberadas para outro aluno manualmente.

Subtarefas:
- [ ] Implementar endpoint POST /admin/agendamentos (criar agendamento em nome do aluno)
- [ ] Reutilizar lógica de validação de US-05 (saldo, conflito, capacidade)
- [ ] Registrar em log quem realizou a alocação (admin)
- [ ] Criar tela de realocar (UI - selecionar aluno + horário + confirmar)
- [ ] Testar: admin aloca → aluno recebe agendamento → validações aplicadas

Critério de Aceite:
- [ ] Admin pode criar agendamento para outro aluno
- [ ] Mesmas validações de aluno se aplicam

---

### US-08: Dashboard de Ocupação (P1)
**Status:** [ ] TODO | [ ] IN PROGRESS | [ ] DONE

Objetivo: Admin acompanha ocupação por horário e estatísticas.

Subtarefas:
- [ ] Implementar endpoint GET /admin/dashboard (retornar estatísticas)
- [ ] Calcular: quantidade de alunos por horário
- [ ] Calcular: vagas livres por horário
- [ ] Calcular: total de agendadas, canceladas, realizadas no período
- [ ] Implementar filtros opcionais: data_inicio, data_fim
- [ ] Criar tela de dashboard (UI - tabela + gráficos)
- [ ] Otimizar SQL/query para performance
- [ ] Testar: dados refletem mudanças em tempo real

Critério de Aceite:
- [ ] Quantidade de alunos por horário exibida
- [ ] Vagas livres por horário exibida
- [ ] Totals de status corretos

---

## FASE 2 - Gestão e Governança

### US-09: Gerenciar Administradores (P2)
**Status:** [ ] TODO | [ ] IN PROGRESS | [ ] DONE

### US-10: Trilha de Auditoria (P2)
**Status:** [ ] TODO | [ ] IN PROGRESS | [ ] DONE

### US-11: Antecedência Mínima de Cancelamento (P2)
**Status:** [ ] TODO | [ ] IN PROGRESS | [ ] DONE

### US-12: Saldo Visível para Aluno (P2)
**Status:** [ ] TODO | [ ] IN PROGRESS | [ ] DONE

### US-13: Filtros no Dashboard (P2)
**Status:** [ ] TODO | [ ] IN PROGRESS | [ ] DONE

---

## FASE 3 - Otimizações e Escala

### US-14: Lista de Espera (P3)
**Status:** [ ] TODO | [ ] IN PROGRESS | [ ] DONE

### US-15: Notificações (P3)
**Status:** [ ] TODO | [ ] IN PROGRESS | [ ] DONE

### US-16: Relatórios Gerenciais (P3)
**Status:** [ ] TODO | [ ] IN PROGRESS | [ ] DONE

### US-17: Sugestões de Otimização (P3)
**Status:** [ ] TODO | [ ] IN PROGRESS | [ ] DONE

---

## Checklist de Infraestrutura (Executar Antes de US-01)

- [ ] Definir stack tecnológico (Frontend, Backend, Banco)
- [ ] Criar repositório git
- [ ] Configurar ambiente de desenvolvimento
- [ ] Escolher biblioteca/framework de autenticação
- [ ] Modelar banco de dados completo
- [ ] Documentar padrões de código (naming, estrutura)
- [ ] Configurar CI/CD básico
