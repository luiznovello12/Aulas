# Documento de Requisitos - Sistema de Horarios

## 1. Objetivo
Construir um sistema web para gestao de horarios de aulas com duracao fixa de 1 hora, contemplando:
- cadastro de administradores;
- cadastro de alunos;
- controle de planos e limite contratado por aluno;
- agendamento e cancelamento de aulas;
- dashboard com ocupacao por horario e quantidade de alunos.

## 2. Escopo do MVP
O MVP deve permitir operacao completa por administradores e operacao basica por alunos para agendamento e cancelamento.

## 3. Perfis de Usuario
### 3.1 Administrador
- cria e gerencia alunos;
- define dias e horarios disponiveis;
- configura capacidade por horario/aula;
- registra ou ajusta agendamentos manualmente;
- acompanha dashboard de ocupacao;
- gerencia administradores (quando habilitado no sistema).

### 3.2 Aluno
- visualiza horarios disponiveis;
- agenda aulas se houver vaga e saldo no plano;
- cancela aulas agendadas;
- visualiza saldo de aulas no periodo contratado.

## 4. Requisitos Funcionais
### RF-01 - Cadastro de Administrador
O sistema deve permitir cadastro de administrador com no minimo:
- nome;
- email unico;
- senha;
- status ativo/inativo.

### RF-02 - Cadastro de Aluno
O sistema deve permitir cadastro de aluno com no minimo:
- nome;
- contato;
- plano contratado;
- limite de aulas por periodo (ex.: mensal);
- dias e horarios de preferencia (opcional para sugestao de agenda).

### RF-03 - Cadastro de Horarios
O sistema deve permitir ao administrador cadastrar horarios de aula com:
- data;
- hora de inicio;
- duracao fixa de 1 hora;
- capacidade maxima de alunos por horario.

### RF-04 - Agendamento de Aula
O sistema deve permitir que aluno (ou admin) realize agendamento em horario disponivel, desde que:
- exista vaga;
- o aluno nao tenha conflito de horario;
- o aluno possua saldo no plano do periodo vigente.

### RF-05 - Cancelamento de Aula
O sistema deve permitir que aluno cancele aula agendada.
Ao cancelar:
- a vaga deve ser liberada automaticamente;
- outro aluno pode ocupar o horario;
- o administrador tambem pode realocar essa vaga.

### RF-06 - Controle de Limite Contratado
O sistema deve controlar a quantidade de aulas contratadas por aluno no periodo e bloquear novos agendamentos quando o limite for atingido.

### RF-07 - Dashboard de Horarios
O sistema deve exibir painel com, no minimo:
- quantidade de alunos por horario;
- capacidade total e vagas livres por horario;
- total de aulas agendadas, canceladas e realizadas no periodo.

## 5. Regras de Negocio
### RN-01
Cada aula tem duracao fixa de 60 minutos.

### RN-02
Aluno nao pode possuir dois agendamentos no mesmo horario.

### RN-03
Aluno so pode agendar se saldo de aulas no periodo for maior que zero.

### RN-04
Ao cancelar aula, a vaga retorna imediatamente para disponibilidade.

### RN-05
O horario liberado pode ser ocupado por outro aluno ou por alocacao manual do administrador.

### RN-06
Capacidade maxima por horario deve ser respeitada em qualquer agendamento (aluno ou admin).

### RN-07
Quando o limite contratado for atingido, novos agendamentos devem ser bloqueados ate renovacao/ajuste do plano.

### RN-08 (Configuravel - recomendado)
Definir antecedencia minima para cancelamento sem penalidade (ex.: 4 horas).

## 6. Fluxos Principais
### 6.1 Fluxo de Agendamento
1. Usuario seleciona horario.
2. Sistema valida capacidade do horario.
3. Sistema valida conflito de horario do aluno.
4. Sistema valida saldo no plano contratado.
5. Sistema confirma agendamento e atualiza saldo.

### 6.2 Fluxo de Cancelamento e Reaproveitamento
1. Aluno solicita cancelamento.
2. Sistema registra cancelamento e libera vaga.
3. Horario aparece como disponivel para novo agendamento.
4. Outro aluno ou admin ocupa a vaga.

## 7. Requisitos Nao Funcionais
### RNF-01 - Seguranca
- autenticacao obrigatoria para administradores e alunos;
- senhas armazenadas com hash seguro.

### RNF-02 - Usabilidade
- interface web responsiva para desktop e mobile.

### RNF-03 - Auditoria
- registrar historico de criacao, agendamento, cancelamento e alteracoes por administrador.

### RNF-04 - Desempenho
- dashboard deve carregar em tempo adequado para uso operacional (meta inicial: ate 2 segundos para volume pequeno/medio).

## 8. Estrutura de Dados (Visao Inicial)
Entidades sugeridas:
- Administrador;
- Aluno;
- Plano;
- Periodo de Contrato;
- Horario (slot de 1 hora);
- Agendamento;
- Cancelamento (log);
- Usuario do agendamento (quem realizou: aluno/admin).

## 9. Criterios de Aceite do MVP
### CA-01
Cadastrar administrador com email unico e autenticar no sistema.

### CA-02
Cadastrar aluno com plano e limite de aulas por periodo.

### CA-03
Criar horarios de 1 hora com capacidade configurada.

### CA-04
Agendar aula respeitando capacidade e limite contratado.

### CA-05
Bloquear agendamento quando aluno atingir limite do plano.

### CA-06
Cancelar aula e liberar vaga para novo agendamento.

### CA-07
Permitir que admin realoque vaga liberada para outro aluno.

### CA-08
Visualizar dashboard com ocupacao por horario e vagas.

## 10. Itens para Definicao (Decisoes de Produto)
1. Periodo de controle do plano sera mensal, quinzenal ou personalizado?
2. Cancelamento dentro da antecedencia minima desconta aula ou nao?
3. Havera lista de espera automatica para horarios lotados?
4. Aluno podera remarcar diretamente ou apenas cancelar e agendar novamente?
5. Havera notificacoes por email/WhatsApp para confirmacao e lembrete?

## 11. Proximos Passos
1. Validar este documento com as regras comerciais reais.
2. Converter requisitos em historias de usuario (backlog).
3. Modelar banco de dados (MER) com base nas entidades.
4. Definir stack tecnica (frontend, backend e banco).
5. Iniciar prototipo de telas principais (admin e aluno).

## 12. Backlog Tecnico Priorizado

### 12.1 Legenda de Prioridade
- P1 = essencial para operacao do MVP;
- P2 = importante para melhorar controle e produtividade;
- P3 = evolucao e automacoes avancadas.

### 12.2 Fase 1 - MVP Operacional (Prioridade P1)
Objetivo: permitir operacao ponta a ponta de cadastro, agenda, cancelamento e controle de limite contratado.

Historias de usuario:
- US-01 (P1): Como administrador, quero me autenticar no sistema para acessar funcionalidades restritas.
	Criterios de aceite:
	- login com email e senha valida;
	- bloqueio para credenciais invalidas;
	- apenas admin ativo consegue acessar.

- US-02 (P1): Como administrador, quero cadastrar alunos com plano e limite de aulas para controlar consumo no periodo.
	Criterios de aceite:
	- cadastro com dados obrigatorios;
	- associacao de plano e quantidade de aulas no periodo;
	- aluno fica apto para agendamento apos cadastro.

- US-03 (P1): Como administrador, quero cadastrar horarios de 1 hora com capacidade para organizar a agenda.
	Criterios de aceite:
	- duracao fixa de 60 minutos;
	- capacidade definida por horario;
	- horario criado aparece como disponivel enquanto houver vaga.

- US-04 (P1): Como aluno, quero visualizar horarios com vagas para escolher uma aula disponivel.
	Criterios de aceite:
	- listar horarios futuros disponiveis;
	- exibir capacidade, ocupacao e vagas restantes.

- US-05 (P1): Como aluno, quero agendar aula para garantir minha vaga.
	Criterios de aceite:
	- sistema bloqueia conflito de horario do mesmo aluno;
	- sistema bloqueia se limite contratado foi atingido;
	- sistema bloqueia quando nao houver vaga;
	- sistema confirma agendamento quando todas as validacoes forem atendidas.

- US-06 (P1): Como aluno, quero cancelar aula para liberar a vaga quando nao puder comparecer.
	Criterios de aceite:
	- cancelamento altera status do agendamento;
	- vaga retorna para disponibilidade imediatamente;
	- horario cancelado pode ser agendado por outro aluno.

- US-07 (P1): Como administrador, quero realocar vagas liberadas para outros alunos quando necessario.
	Criterios de aceite:
	- admin pode criar agendamento em nome do aluno;
	- mesmas validacoes de capacidade, conflito e saldo sao aplicadas.

- US-08 (P1): Como administrador, quero visualizar dashboard de ocupacao para acompanhar a agenda.
	Criterios de aceite:
	- quantidade de alunos por horario;
	- vagas livres por horario;
	- totais de agendadas, canceladas e realizadas no periodo.

Entregaveis tecnicos da fase:
- autenticacao e autorizacao basicas;
- CRUD de aluno;
- CRUD de horario;
- modulo de agendamento e cancelamento com validacoes de negocio;
- dashboard operacional inicial.

### 12.3 Fase 2 - Gestao e Governanca (Prioridade P2)
Objetivo: aumentar confiabilidade operacional, rastreabilidade e administracao do sistema.

Historias de usuario:
- US-09 (P2): Como administrador, quero cadastrar e gerenciar outros administradores para distribuir operacao.
- US-10 (P2): Como administrador, quero ter trilha de auditoria para saber quem alterou cada agendamento.
- US-11 (P2): Como administrador, quero aplicar regra de antecedencia minima de cancelamento para padronizar politica.
- US-12 (P2): Como aluno, quero visualizar saldo de aulas por periodo para planejar meus agendamentos.
- US-13 (P2): Como administrador, quero filtros no dashboard por data, horario e status para analise diaria.

Entregaveis tecnicos da fase:
- modulo de administradores;
- logs de auditoria;
- politicas configuraveis de cancelamento;
- dashboard com filtros e consultas.

### 12.4 Fase 3 - Otimizacoes e Escala (Prioridade P3)
Objetivo: automatizar remanejamentos, melhorar comunicacao com alunos e reduzir ociosidade de horario.

Historias de usuario:
- US-14 (P3): Como aluno, quero entrar em lista de espera para horarios lotados e ser avisado quando abrir vaga.
- US-15 (P3): Como aluno, quero receber notificacoes de confirmacao, lembrete e cancelamento.
- US-16 (P3): Como administrador, quero relatorios de ocupacao e cancelamento para tomada de decisao.
- US-17 (P3): Como administrador, quero sugestoes de horarios com baixa ocupacao para ajustar oferta.

Entregaveis tecnicos da fase:
- lista de espera automatica;
- motor de notificacoes (email/WhatsApp, conforme estrategia);
- relatorios gerenciais;
- indicadores de ocupacao e ociosidade.

### 12.5 Dependencias Tecnicas Recomendadas
- definir stack de autenticacao e permissao antes da Fase 1;
- modelar banco com foco em consistencia de agendamento concorrente;
- implementar transacoes no backend para evitar overbooking de vagas;
- criar testes automatizados para validacoes criticas (saldo, conflito, capacidade, cancelamento).

### 12.6 Sequencia de Execucao Sugerida (Sprint a Sprint)
1. Sprint 1: autenticacao admin + cadastro aluno + cadastro horario.
2. Sprint 2: agendamento com validacoes completas + cancelamento.
3. Sprint 3: dashboard MVP + realocacao por admin + ajustes de usabilidade.
4. Sprint 4: governanca (auditoria, regra de cancelamento, saldo visivel).
5. Sprint 5+: automacoes de lista de espera, notificacoes e relatorios.
