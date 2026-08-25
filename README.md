# API Connect

API REST profissional para gerenciamento de usuários — MVP desenvolvido para a disciplina de Desenvolvimento Back-end.


<img width="940" height="787" alt="api-connect-img" src="https://github.com/user-attachments/assets/933acb68-8b9a-48ee-a6e9-fe7dbee41e81" />


## Objetivo

Fornecer uma base funcional de API REST seguindo os padrões HTTP e arquitetura RESTful, permitindo operações de criação, leitura, atualização e remoção (CRUD) de registros de usuários.

## Tecnologias

- Node.js
- Express
- JavaScript
- npm
- Nodemon (desenvolvimento)

## Execução local

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em modo desenvolvimento (recarrega automaticamente)
npm run dev

# 3. Ou executar diretamente
npm start
```

O servidor inicia na porta `3000`: `http://localhost:3000/`

## Estrutura de pastas

```
api-connect/
├── public/          # Interface web (HTML/JS)
├── src/
│   ├── app.js       # Configuração Express + middleware
│   ├── server.js    # Ponto de entrada (listen)
│   ├── routes/      # Definição dos endpoints
│   ├── controllers/ # Lógica de negócio (CRUD)
│   └── data/        # Persistência provisória (array)
├── .gitignore       # Exclui node_modules
├── package.json     # Dependências e scripts
└── README.md        # Este arquivo
```

## Endpoints

| Método | Endpoint | Descrição | Status de sucesso |
|--------|----------|-----------|-------------------|
| GET | `/users` | Listar todos os usuários | 200 |
| GET | `/users/:id` | Buscar usuário por ID | 200 |
| POST | `/users` | Cadastrar novo usuário | 201 |
| PUT | `/users/:id` | Atualizar usuário | 200 |
| DELETE | `/users/:id` | Remover usuário | 204 |

### Exemplos de uso

**Listar:**
```bash
curl http://localhost:3000/users
```

**Cadastrar:**
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"João","email":"joao@email.com"}'
```

**Atualizar:**
```bash
curl -X PUT http://localhost:3000/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"João Silva"}'
```

**Remover:**
```bash
curl -X DELETE http://localhost:3000/users/1
```

## Validação

As rotas `POST` e `PUT` exigem os campos `name` e `email`. Caso faltem, retornam `400 Bad Request` com `{ error: "..." }`.

## Interface

Acesse `http://localhost:3000/` para utilizar a interface web integrada (cadastro, listagem, edição e exclusão com exibição das respostas JSON em tempo real).

## Autora

- Letícia Geovú
