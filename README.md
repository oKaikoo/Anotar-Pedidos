# Anotar Pedidos

Sistema web para gerenciamento de pedidos de salgados, desenvolvido com React no frontend e Node.js no backend, utilizando MySQL como banco de dados.

---

## Sobre o projeto

O **Anotar Pedidos** é uma aplicação CRUD completa que permite cadastrar, visualizar, atualizar e excluir pedidos de clientes de uma salgaderia.

O sistema foi desenvolvido com foco em prática de desenvolvimento Full Stack e consumo de API REST.

---

## Funcionalidades

- Cadastro de pedidos de clientes
- Listagem de pedidos em tempo real
- Marcar pedidos como “Entregue”
- Exclusão de pedidos
- Integração com banco de dados MySQL
- Comunicação entre frontend e backend via API REST

---

## Tecnologias utilizadas

### Frontend
- React
- JavaScript (ES6+)
- CSS
- Fetch API

### Backend
- Node.js
- Express
- MySQL
- dotenv
- CORS

---

## Estrutura do projeto

```txt
Anotar-Pedidos/
│
├── backend/
│   ├── src/
│   ├── routes/
│   ├── database/
│   ├── .env (não enviado ao GitHub)
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   ├── index.html
│   ├── style.css
│
├── .gitignore
└── README.md
```

---

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/oKaikoo/Anotar-Pedidos.git
```

---

### 2. Backend

```bash
cd backend
npm install
```

Criar o arquivo `.env`:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=salgados
```

Rodar o servidor:

```bash
npm start
```

---

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Objetivo do projeto

Este projeto foi desenvolvido para praticar:

- Desenvolvimento Full Stack
- Criação de API REST com Node.js
- Integração com banco de dados MySQL
- Uso de React para construção de interface
- Consumo de API com Fetch
- Organização de projetos e versionamento com Git/GitHub

---

## Possíveis melhorias futuras

- Sistema de login e autenticação
- Dashboard com estatísticas
- Melhorias na interface (UI/UX)
- Deploy do backend e frontend online
- Refatoração para arquitetura mais modular

---

## Autor

Desenvolvido por **Caio Fernandes**
