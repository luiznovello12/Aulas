# Modelo de Banco de Dados - Sistema de Horarios

## 1. Diagrama Lógico (Fase 1 MVP)

```
┌─────────────────┐         ┌──────────────────┐
│  ADMINISTRADOR  │         │      ALUNO       │
├─────────────────┤         ├──────────────────┤
│ id (PK)         │         │ id (PK)          │
│ nome            │         │ nome             │
│ email (UNIQUE)  │         │ email (UNIQUE)   │
│ senha_hash      │         │ contato          │
│ ativo           │         │ id_plano (FK)    │
│ data_criacao    │         │ data_criacao     │
│                 │         │ ativo            │
└─────────────────┘         └──────────────────┘
                                     │
                                     │
                    ┌────────────────┼────────────────┐
                    ↓                ↓                ↓
            ┌──────────────┐  ┌─────────────┐  ┌─────────────┐
            │    PLANO     │  │   SALDO     │  │AGENDAMENTO  │
            ├──────────────┤  ├─────────────┤  ├─────────────┤
            │ id (PK)      │  │ id (PK)     │  │ id (PK)     │
            │ nome         │  │ id_aluno(FK)│  │ id_aluno(FK)│
            │ qtd_aulas    │  │ id_plano(FK)│  │ id_horario(FK)
            │ periodo_dias │  │ aulas_total │  │ data_horario│
            │ descricao    │  │ aulas_usadas│  │ status      │
            │              │  │ periodo_mes │  │ data_agende│
            │              │  │ data_reset  │  │ criado_por  │
            └──────────────┘  └─────────────┘  └─────────────┘
                                                       │
                                                       │
                                            ┌──────────┴──────────┐
                                            ↓                     ↓
                                    ┌──────────────┐    ┌──────────────────┐
                                    │   HORARIO    │    │  CANCELAMENTO    │
                                    ├──────────────┤    ├──────────────────┤
                                    │ id (PK)      │    │ id (PK)          │
                                    │ data         │    │ id_agendamento(FK)
                                    │ hora_inicio  │    │ data_cancelamento│
                                    │ duracao_min  │    │ motivo           │
                                    │ capacidade   │    │ cancelado_por    │
                                    │ ocupacao     │    │ aula_desconta    │
                                    │ vagas_restantes    │                  │
                                    │ ativo        │    └──────────────────┘
                                    │ data_criacao │
                                    │ criado_por(FK)
                                    └──────────────┘
```

---

## 2. Especificação de Tabelas

### Tabela: ADMINISTRADOR
Armazena dados dos usuários administradores.

```sql
CREATE TABLE ADMINISTRADOR (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    senha_hash VARCHAR(255) NOT NULL,
    status ENUM('ativo', 'inativo') DEFAULT 'ativo',
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    data_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

---

### Tabela: PLANO
Armazena tipos de planos de aulas (ex: básico 4 aulas/mês, premium 8 aulas/mês).

```sql
CREATE TABLE PLANO (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    qtd_aulas INT NOT NULL,
    periodo_dias INT DEFAULT 30,  -- dias para renovação (ex: 30 para mensal)
    descricao VARCHAR(255),
    ativo BOOLEAN DEFAULT TRUE,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

### Tabela: ALUNO
Armazena dados dos alunos.

```sql
CREATE TABLE ALUNO (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    contato VARCHAR(20),
    id_plano INT NOT NULL,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ativo BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (id_plano) REFERENCES PLANO(id)
);
```

---

### Tabela: SALDO
Controla quantidade de aulas consumidas por aluno em cada período.
Permite rastrear saldo disponível para agendamento.

```sql
CREATE TABLE SALDO (
    id INT PRIMARY KEY AUTO_INCREMENT,
    id_aluno INT NOT NULL,
    id_plano INT NOT NULL,
    aulas_total INT NOT NULL,          -- limite contratado neste período
    aulas_usadas INT DEFAULT 0,         -- quanto já foi consumido
    periodo_inicio DATE NOT NULL,      -- início do período contratado
    periodo_fim DATE NOT NULL,         -- fim do período contratado
    data_reset DATE,                   -- próxima data de reset do saldo
    ativo BOOLEAN DEFAULT TRUE,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_aluno) REFERENCES ALUNO(id),
    FOREIGN KEY (id_plano) REFERENCES PLANO(id),
    UNIQUE KEY uk_aluno_periodo (id_aluno, periodo_inicio)
);
```

---

### Tabela: HORARIO
Armazena slots de aula disponíveis (1 hora cada).

```sql
CREATE TABLE HORARIO (
    id INT PRIMARY KEY AUTO_INCREMENT,
    data DATE NOT NULL,
    hora_inicio TIME NOT NULL,
    duracao_minutos INT DEFAULT 60,
    capacidade INT NOT NULL,
    ocupacao INT DEFAULT 0,            -- quantidade de agendamentos ativos
    vagas_restantes INT GENERATED ALWAYS AS (capacidade - ocupacao) STORED,
    ativo BOOLEAN DEFAULT TRUE,
    id_criado_por INT NOT NULL,        -- admin que criou
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_criado_por) REFERENCES ADMINISTRADOR(id),
    UNIQUE KEY uk_horario (data, hora_inicio),
    INDEX idx_data_status (data, ativo),
    INDEX idx_vagas (vagas_restantes)
);
```

---

### Tabela: AGENDAMENTO
Registra cada aula agendada por um aluno.

```sql
CREATE TABLE AGENDAMENTO (
    id INT PRIMARY KEY AUTO_INCREMENT,
    id_aluno INT NOT NULL,
    id_horario INT NOT NULL,
    data_agendamento TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('agendado', 'realizado', 'cancelado', 'falta') DEFAULT 'agendado',
    id_criado_por INT NOT NULL,        -- admin ou aluno que criou
    tipo_criador ENUM('aluno', 'admin') DEFAULT 'aluno',
    observacoes VARCHAR(255),
    data_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (id_aluno) REFERENCES ALUNO(id),
    FOREIGN KEY (id_horario) REFERENCES HORARIO(id),
    FOREIGN KEY (id_criado_por) REFERENCES ADMINISTRADOR(id),
    UNIQUE KEY uk_agendamento (id_aluno, id_horario),  -- evita duplicate no mesmo horário
    INDEX idx_status (status),
    INDEX idx_aluno (id_aluno),
    INDEX idx_horario (id_horario)
);
```

---

### Tabela: CANCELAMENTO
Log de cancelamentos para rastreabilidade e análise.

```sql
CREATE TABLE CANCELAMENTO (
    id INT PRIMARY KEY AUTO_INCREMENT,
    id_agendamento INT NOT NULL,
    id_aluno INT NOT NULL,
    data_cancelamento TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    motivo VARCHAR(255),
    cancelado_por INT NOT NULL,        -- admin ou aluno
    tipo_cancelador ENUM('aluno', 'admin') DEFAULT 'aluno',
    aula_desconta BOOLEAN DEFAULT FALSE,  -- true se o cancelamento desconta a aula (penalidade)
    FOREIGN KEY (id_agendamento) REFERENCES AGENDAMENTO(id),
    FOREIGN KEY (id_aluno) REFERENCES ALUNO(id),
    FOREIGN KEY (cancelado_por) REFERENCES ADMINISTRADOR(id),
    INDEX idx_aluno (id_aluno),
    INDEX idx_data (data_cancelamento)
);
```

---

## 3. Fluxo de Dados - Operações Críticas

### Operação: Agendar Aula

**Validações (devem ser executadas atômicamente):**

1. Verificar se aluno existe e está ativo.
2. Verificar se horário existe, está ativo e tem vaga.
3. Verificar se aluno não tem agendamento no mesmo horário.
4. Verificar saldo:
   - SELECT * FROM SALDO WHERE id_aluno = ? AND periodo_inicio <= NOW() AND periodo_fim >= NOW()
   - Validar: aulas_total - aulas_usadas > 0
5. Se tudo OK:
   - INSERT INTO AGENDAMENTO (...)
   - UPDATE HORARIO SET ocupacao = ocupacao + 1 WHERE id = ?
   - UPDATE SALDO SET aulas_usadas = aulas_usadas + 1 WHERE id_aluno = ? AND ativo = TRUE

**Nota:** Usar transação (BEGIN / COMMIT / ROLLBACK) para garantir consistência.

---

### Operação: Cancelar Aula

**Passos:**

1. Verificar se agendamento existe e está em status 'agendado'.
2. Registrar cancelamento em CANCELAMENTO.
3. Atualizar status em AGENDAMENTO para 'cancelado'.
4. UPDATE HORARIO SET ocupacao = ocupacao - 1 WHERE id = ?
5. UPDATE SALDO SET aulas_usadas = aulas_usadas - 1 (recupera aula).

**Nota:** Também executar em transação.

---

### Operação: Reset de Saldo (Período)

**Quando realizar:** Diariamente ou ao agendar (se período expirou).

```sql
-- Alunos com período vencido recebem novo saldo
UPDATE SALDO 
SET 
    aulas_usadas = 0,
    periodo_inicio = periodo_fim + INTERVAL 1 DAY,
    periodo_fim = DATE_ADD(periodo_fim, INTERVAL periodo_dias DAY)
WHERE 
    periodo_fim < NOW()
    AND ativo = TRUE;
```

---

## 4. Índices Recomendados (Performance)

```sql
-- Autenticação rápida
CREATE INDEX idx_admin_email ON ADMINISTRADOR(email);

-- Listagem de horários com vagas disponíveis
CREATE INDEX idx_horario_data_vagas ON HORARIO(data, vagas_restantes);

-- Query do dashboard: agendamentos por horário
CREATE INDEX idx_agendamento_horario_status ON AGENDAMENTO(id_horario, status);

-- Query de saldo por aluno
CREATE INDEX idx_saldo_aluno_ativo ON SALDO(id_aluno, ativo);

-- Histórico de cancelamentos por aluno
CREATE INDEX idx_cancelamento_aluno_data ON CANCELAMENTO(id_aluno, data_cancelamento);
```

---

## 5. Queries Importantes (Exemplos de Backend)

### Query 1: Listar Horários Disponíveis para Aluno

```sql
SELECT 
    h.id,
    h.data,
    h.hora_inicio,
    h.capacidade,
    h.ocupacao,
    h.vagas_restantes,
    CASE WHEN h.vagas_restantes > 0 THEN 'disponível' ELSE 'lotado' END AS status
FROM HORARIO h
WHERE 
    h.data >= CURDATE()
    AND h.ativo = TRUE
    AND h.vagas_restantes > 0
ORDER BY h.data, h.hora_inicio;
```

### Query 2: Validar Conflito de Agendamento

```sql
SELECT COUNT(*) as conflito
FROM AGENDAMENTO a
JOIN HORARIO h ON a.id_horario = h.id
WHERE 
    a.id_aluno = ?
    AND h.data = ?
    AND h.hora_inicio = ?
    AND a.status IN ('agendado', 'realizado');
```

### Query 3: Obter Saldo Vigente do Aluno

```sql
SELECT 
    id,
    aulas_total,
    aulas_usadas,
    (aulas_total - aulas_usadas) AS aulas_disponiveis,
    periodo_inicio,
    periodo_fim
FROM SALDO
WHERE 
    id_aluno = ?
    AND periodo_inicio <= CURDATE()
    AND periodo_fim >= CURDATE()
    AND ativo = TRUE
LIMIT 1;
```

### Query 4: Dashboard - Ocupação por Horário

```sql
SELECT 
    h.id,
    h.data,
    h.hora_inicio,
    h.capacidade,
    COUNT(CASE WHEN a.status = 'agendado' THEN 1 END) AS agendadas,
    COUNT(CASE WHEN a.status = 'cancelado' THEN 1 END) AS canceladas,
    COUNT(CASE WHEN a.status = 'realizado' THEN 1 END) AS realizadas
FROM HORARIO h
LEFT JOIN AGENDAMENTO a ON h.id = a.id_horario
WHERE 
    h.data >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
    AND h.ativo = TRUE
GROUP BY h.id, h.data, h.hora_inicio
ORDER BY h.data, h.hora_inicio;
```

---

## 6. Notas de Implementação

1. **Autenticação:** Usar JWT com refresh token ou Session com cookies seguros.
2. **Hash de Senha:** Usar bcrypt ou Argon2, nunca armazenar em texto plano.
3. **Transações:** Críticas em Agendar e Cancelar para evitar race conditions.
4. **Timestamps:** Sempre usar TIMESTAMP ou DATETIME com timezone awareness.
5. **Soft Delete:** Atualmente usa flag `ativo`, não delete físico (melhor para auditoria).
6. **Backup:** Implementar rotina de backup do banco regulamente.

---

## 7. Migração de Dados (Próximas Fases)

Para Fase 2, adicionar tabelas:
- AUDITORIA (log de todas as operações)
- CONFIGURACAO (políticas como antecedência mínima de cancelamento)

Para Fase 3, adicionar:
- LISTA_ESPERA
- NOTIFICACAO
- RELATORIO_AGENDADO
