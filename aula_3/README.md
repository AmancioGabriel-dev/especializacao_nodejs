# 🏋️ GymPass Style API

> API REST completa para gerenciamento de check-ins em academias, desenvolvida com foco em **Clean Architecture**, **SOLID** e **Test-Driven Development (TDD)**.

[![Run Unit Tests](https://github.com/seu-usuario/gympass-api/actions/workflows/run-unit-tests.yml/badge.svg)](https://github.com/seu-usuario/gympass-api/actions/workflows/run-unit-tests.yml)
[![Run E2E Tests](https://github.com/seu-usuario/gympass-api/actions/workflows/run-e2e-tests.yml/badge.svg)](https://github.com/seu-usuario/gympass-api/actions/workflows/run-e2e-tests.yml)

## 🎯 Sobre o Projeto

Este projeto foi desenvolvido como parte da minha especialização em Node.js, onde implementei uma API completa inspirada no modelo de negócio da GymPass. A aplicação permite que usuários realizem check-ins em academias parceiras, com validações de distância, limite diário e controle de acesso baseado em roles (ADMIN/MEMBER).

**O grande diferencial deste projeto está na qualidade do código e na cobertura de testes**, com **100% dos testes E2E e unitários passando**, demonstrando domínio em práticas modernas de desenvolvimento.

## 🚀 Tecnologias e Conceitos Aplicados

### Backend & Framework
- **Node.js** + **TypeScript** - Type safety e desenvolvimento escalável
- **Fastify** - Framework web de alta performance (3x mais rápido que Express)
- **Prisma ORM** - Type-safe database access com migrations automáticas
- **PostgreSQL** - Banco de dados relacional com suporte a geolocalização

### Arquitetura & Padrões
- **Clean Architecture** - Separação clara de responsabilidades
- **SOLID Principles** - Código manutenível e extensível
- **Repository Pattern** - Abstração da camada de dados
- **Factory Pattern** - Criação padronizada de use cases
- **Dependency Injection** - Inversão de dependências para facilitar testes

### Autenticação & Segurança
- **JWT (JSON Web Tokens)** - Autenticação stateless
- **Refresh Tokens** - Renovação segura de sessões via cookies
- **BCrypt** - Hash de senhas com salt
- **RBAC** - Role-Based Access Control (ADMIN/MEMBER)

### Testes & Qualidade
- **Vitest** - Test runner moderno e rápido
- **Supertest** - Testes HTTP de integração
- **100% de cobertura E2E** - Todos os endpoints testados
- **Testes Unitários** - Isolamento com repositories in-memory
- **CI/CD** - GitHub Actions para testes automáticos

### DevOps & Ferramentas
- **Docker** - Containerização do PostgreSQL
- **GitHub Actions** - Pipelines de CI/CD
- **ESM (ES Modules)** - Módulos JavaScript modernos
- **Zod** - Validação de schemas em runtime

## 💡 Principais Funcionalidades

### 👤 Gestão de Usuários
- [x] Cadastro de usuários com validação de e-mail único
- [x] Autenticação JWT com refresh token
- [x] Perfil do usuário autenticado
- [x] Sistema de permissões (ADMIN/MEMBER)

### 🏢 Gestão de Academias
- [x] Cadastro de academias (apenas ADMIN)
- [x] Busca de academias por nome
- [x] Busca de academias próximas (até 10km) usando cálculo de distância geográfica
- [x] Armazenamento de coordenadas geográficas (latitude/longitude)

### ✅ Sistema de Check-ins
- [x] Check-in em academias com validação de distância (100m)
- [x] Limite de 1 check-in por dia por usuário
- [x] Histórico de check-ins paginado (20 itens/página)
- [x] Métricas de check-ins do usuário
- [x] Validação de check-ins por administradores (até 20min após criação)

## 🎓 Aprendizados Técnicos Destacados

Durante o desenvolvimento deste projeto, aprofundei conhecimentos em:

### 1. **Arquitetura de Software**
- Implementação prática de Clean Architecture em Node.js
- Separação entre camadas de domínio, aplicação e infraestrutura
- Uso de inversão de dependências para desacoplamento

### 2. **Estratégias de Teste Avançadas**
- Refatoração completa do ambiente de testes E2E
- Resolução de problemas complexos de isolamento de testes
- Implementação de custom Vitest environment para PostgreSQL
- Estratégia de TRUNCATE para limpeza de dados entre testes

### 3. **Geolocalização e Cálculos Matemáticos**
- Implementação da fórmula de Haversine para cálculo de distância entre coordenadas
- Validação de proximidade geográfica em tempo real

### 4. **Segurança e Boas Práticas**
- Implementação de JWT com refresh tokens
- Hash de senhas com bcrypt
- Controle de acesso baseado em roles (RBAC)
- Validação de dados com Zod

### 5. **Performance e Otimização**
- Uso de Fastify para alta performance
- Paginação eficiente de resultados
- Índices de banco de dados para consultas otimizadas

## 📋 Regras de Negócio Implementadas

### Requisitos Funcionais (RFs)
- ✅ Cadastro de usuários
- ✅ Autenticação de usuários
- ✅ Obter perfil do usuário logado
- ✅ Obter número de check-ins do usuário
- ✅ Obter histórico de check-ins do usuário
- ✅ Buscar academias próximas (até 10km)
- ✅ Buscar academias por nome
- ✅ Realizar check-in em academia
- ✅ Validar check-in
- ✅ Cadastrar academia

### Regras de Negócio (RNs)
- ✅ Usuário não pode se cadastrar com e-mail duplicado
- ✅ Usuário não pode fazer 2 check-ins no mesmo dia
- ✅ Usuário não pode fazer check-in se não estiver perto (100m) da academia
- ✅ Check-in só pode ser validado até 20 minutos após criado
- ✅ Check-in só pode ser validado por administradores
- ✅ Academia só pode ser cadastrada por administradores

### Requisitos Não Funcionais (RNFs)
- ✅ Senha criptografada com bcrypt
- ✅ Dados persistidos em PostgreSQL
- ✅ Listas de dados paginadas com 20 itens por página
- ✅ Usuário identificado por JWT (access + refresh tokens)

## 🛠️ Como Executar o Projeto

### Pré-requisitos
- Node.js 18+
- Docker e Docker Compose
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/gympass-api.git
cd gympass-api

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env

# Suba o banco de dados PostgreSQL
docker-compose up -d

# Execute as migrations
npx prisma migrate deploy

# Inicie o servidor de desenvolvimento
npm run dev
```

O servidor estará rodando em `http://localhost:3333`

### Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev          # Inicia o servidor em modo watch

# Build
npm run build        # Compila o projeto para produção
npm start           # Inicia o servidor em produção

# Testes
npm test            # Executa testes unitários
npm run test:watch  # Testes unitários em modo watch
npm run test:e2e    # Executa testes E2E
npm run test:coverage # Gera relatório de cobertura
npm run test:ui     # Interface visual dos testes

# Prisma
npx prisma studio   # Interface visual do banco de dados
npx prisma migrate dev # Cria nova migration
```

## 📊 Estrutura do Projeto

```
src/
├── @types/          # Definições de tipos TypeScript
├── env/             # Validação de variáveis de ambiente
├── http/
│   ├── controllers/ # Controllers HTTP (camada de apresentação)
│   └── middlewares/ # Middlewares (autenticação, RBAC)
├── lib/             # Configurações de bibliotecas (Prisma)
├── repositories/    # Camada de acesso a dados
│   ├── prisma/      # Implementações com Prisma
│   └── in-memory/   # Implementações para testes
├── use-cases/       # Regras de negócio (casos de uso)
│   └── factories/   # Factories para criação de use cases
└── utils/           # Utilitários e helpers

prisma/
├── migrations/      # Migrations do banco de dados
└── vitest-environment-prisma/ # Ambiente customizado de testes
```

## 🧪 Cobertura de Testes

- ✅ **22 testes unitários** - 100% de cobertura dos use cases
- ✅ **11 testes E2E** - 100% de cobertura dos endpoints
- ✅ **CI/CD configurado** - Testes automáticos em PRs e pushes

## 📈 Próximas Melhorias

- [ ] Implementar cache com Redis
- [ ] Adicionar documentação Swagger/OpenAPI
- [ ] Implementar rate limiting
- [ ] Adicionar logs estruturados (Winston/Pino)
- [ ] Implementar notificações por email
- [ ] Deploy em produção (Railway/Render)

## 👨‍💻 Desenvolvedor

**Gabriel Amancio**

Este projeto demonstra minha capacidade de:
- ✨ Desenvolver APIs RESTful robustas e escaláveis
- 🏗️ Aplicar padrões de arquitetura e design patterns
- 🧪 Implementar testes automatizados com alta cobertura
- 🔒 Garantir segurança e boas práticas de desenvolvimento
- 📚 Documentar código de forma clara e profissional
- 🚀 Resolver problemas complexos de forma estruturada

---

⭐ **Se este projeto foi útil ou interessante, considere deixar uma estrela!**
