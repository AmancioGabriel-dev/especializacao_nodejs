# Tasks API

Uma API RESTful para gerenciamento de tarefas, construída **100% com Node.js puro**, sem uso de frameworks como Express ou Fastify.

## Sobre o Projeto

Este projeto foi desenvolvido como parte da especialização em Node.js, com foco em entender os fundamentos da plataforma através da construção de uma API completa usando apenas módulos nativos do Node.js.

## Evolução e Conceitos Aplicados

### 1. HTTP Server Nativo
- Criação de servidor HTTP usando `node:http`
- Manipulação de requisições e respostas sem frameworks
- Implementação manual de roteamento com regex

### 2. Sistema de Roteamento Customizado
- **Rotas dinâmicas** com parâmetros (ex: `/task/:id`)
- **Regex personalizado** para matching de rotas com `buildRoutePath()`
- Captura de parâmetros de URL usando Named Groups
- Extração de query parameters

### 3. Middlewares
- Middleware de parsing JSON usando **Streams**
- Processamento assíncrono de chunks do request body
- Uso de `for await...of` para leitura de streams

### 4. Persistência de Dados
- Sistema de banco de dados em memória com persistência em JSON
- **Campos privados** (#database) usando sintaxe moderna do JavaScript
- Operações CRUD completas (Create, Read, Update, Delete, Patch)
- Sistema de busca com filtros dinâmicos

### 5. Recursos Avançados
- **Importação em massa** via CSV usando `csv-parser`
- Requisições HTTP usando módulo nativo `node:http`
- Uso de `import.meta.url` para resolução de caminhos
- ES Modules (type: "module")
- UUIDs para identificação única usando `node:crypto`

## Estrutura do Projeto

```
tasks_api/
├── src/
│   ├── middlewares/
│   │   └── json.js              # Middleware para parsing de JSON
│   ├── utils/
│   │   ├── build-route-path.js  # Construtor de regex para rotas
│   │   ├── extract-query-parameters.js
│   │   └── import-csv.js        # Script de importação de tarefas
│   ├── database.js              # Camada de persistência
│   ├── routes.js                # Definição das rotas
│   └── server.js                # Servidor HTTP
├── db.json                      # Banco de dados (gerado automaticamente)
└── package.json
```

## Endpoints da API

### POST `/task`
Cria uma nova tarefa.

**Body:**
```json
{
  "title": "Minha tarefa",
  "description": "Descrição da tarefa"
}
```

**Response:** `201 Created`

---

### GET `/task`
Lista todas as tarefas ou busca por título/descrição.

**Query Parameters (opcionais):**
- `title` - Busca tarefas por título
- `description` - Busca tarefas por descrição

**Response:** `200 OK`
```json
[
  {
    "id": "uuid",
    "title": "Minha tarefa",
    "description": "Descrição da tarefa",
    "completed_at": null,
    "created_at": "2025-01-17T...",
    "updated_at": "2025-01-17T..."
  }
]
```

---

### PUT `/task/:id`
Atualiza uma tarefa existente.

**Body:**
```json
{
  "title": "Novo título",
  "description": "Nova descrição"
}
```

**Response:**
- `204 No Content` - Sucesso
- `404 Not Found` - Tarefa não encontrada

---

### DELETE `/task/:id`
Remove uma tarefa.

**Response:**
- `204 No Content` - Sucesso
- `404 Not Found` - Tarefa não encontrada

---

### PATCH `/task/complete/:id`
Marca uma tarefa como completa ou pendente.

**Body:**
```json
{
  "status": "completed"
}
```
ou
```json
{
  "status": "pending"
}
```

**Response:**
- `200 OK` - Sucesso
- `400 Bad Request` - Status inválido
- `404 Not Found` - Tarefa não encontrada

## Como Executar

### Pré-requisitos
- Node.js 18+ (para usar `fetch` e outras features modernas)

### Instalação
```bash
npm install
```

### Executar o servidor
```bash
node src/server.js
```

O servidor estará rodando em `http://localhost:3000`

### Importar tarefas via CSV
```bash
node src/utils/import-csv.js
```

**Formato esperado do CSV:**
```csv
title,description
Tarefa 1,Descrição da tarefa 1
Tarefa 2,Descrição da tarefa 2
```

## Tecnologias Utilizadas

- **Node.js** (100% módulos nativos)
- **csv-parser** (única dependência externa)

### Módulos Nativos:
- `node:http` - Servidor HTTP
- `node:fs` / `node:fs/promises` - Sistema de arquivos
- `node:crypto` - Geração de UUIDs
- `node:buffer` - Manipulação de buffers

## Aprendizados

Este projeto consolidou diversos conceitos fundamentais:

1. Como o Node.js processa requisições HTTP internamente
2. O funcionamento de Streams e processamento assíncrono
3. Regex avançado para roteamento dinâmico
4. Manipulação de arquivos JSON para persistência
5. Uso de classes modernas do JavaScript (campos privados)
6. Importação de dados em lote com streams de arquivo
7. Requisições HTTP usando apenas módulos nativos

---

**Autor:** Gabriel Amancio
**Licença:** ISC