# Users API

API para cadastro, busca, listagem e remoção de usuários.

## Stack

- Node.js
- TypeScript
- Fastify
- Zod
- Knex
- PostgreSQL
- bcrypt

## Pré-requisitos

- Node.js 20+
- PostgreSQL em execução

## Variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
PORT=
DB_HOST=
DB_PORT=
DB_USER=
DB_DATABASE=
DB_PASSWORD=
```

## Como rodar o projeto

```bash
npm install
npm run knex -- migrate:latest
npm run dev
```

Servidor padrão: `http://localhost:3333`

## Scripts

- `npm run dev`: inicia a API em modo watch com `tsx`
- `npm run knex -- migrate:latest`: aplica migrations
- `npm run knex -- migrate:rollback`: desfaz a última migration

## Rotas

- `GET /users`: lista usuários
- `GET /users/:email`: busca usuário por email
- `POST /users`: cria usuário
- `DELETE /users/:id`: remove usuário por ID (UUID)

## Exemplo de criação de usuário

**Request**

```http
POST /users
Content-Type: application/json

{
  "name": "Pedro Lucas",
  "email": "pedro@email.com",
  "password": "12345678"
}
```

**Response (201)**

```json
{
  "user": [
    {
      "id": "uuid",
      "name": "Pedro Silva",
      "email": "pedro@email.com",
      "createdAt": "2026-02-11T00:00:00.000Z"
    }
  ]
}
```
