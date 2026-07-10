# Expense Control

Sistema web para gerenciamento de receitas e despesas, desenvolvido como solução para um desafio técnico. A aplicação permite o cadastro de pessoas, registro de transações financeiras e geração de um relatório consolidado contendo receitas, despesas e saldo individual de cada pessoa, além dos totais gerais da aplicação.

O projeto foi desenvolvido seguindo uma arquitetura cliente-servidor, composta por uma API REST em ASP.NET Core e uma aplicação Web em React, separando a camada de apresentação da lógica de negócio.

---

## 📖 Sobre o desafio

O objetivo do desafio consiste em desenvolver uma aplicação capaz de controlar receitas e despesas de diferentes pessoas.

### Requisitos principais

- Cadastro de pessoas
- Cadastro de receitas e despesas
- Associação das transações a uma pessoa
- Consulta consolidada contendo:
  - Total de receitas por pessoa
  - Total de despesas por pessoa
  - Saldo individual
- Exibição dos totais gerais da aplicação
- Aplicação de regras de negócio

### Regra implementada

Uma pessoa menor de 18 anos não pode possuir transações do tipo **Receita**, sendo permitido apenas o cadastro de despesas.

Essa validação é realizada exclusivamente no back-end, garantindo a integridade das regras de negócio independentemente do cliente que consumir a API.

---

# 🏗 Arquitetura

O projeto foi dividido em duas aplicações independentes.

```text
Expense Control

├── expense-control-api
│
│   API REST
│   ASP.NET Core
│   Entity Framework Core
│
└── expense-control-web
    React
    TypeScript
    Vite
```

Essa separação facilita a manutenção, escalabilidade e futura substituição de qualquer uma das camadas.

---

# 🖥 Front-end

O front-end foi desenvolvido utilizando React e TypeScript e é responsável por toda interação com o usuário.

### Funcionalidades

- Cadastro de pessoas
- Cadastro de transações
- Consumo da API REST
- Dashboard financeiro
- Exibição do relatório consolidado
- Componentes reutilizáveis
- Validação de formulários

### Tecnologias

- React
- TypeScript
- Vite
- Axios
- React Hook Form
- CSS Modules

---

# ⚙ Back-end

A API foi desenvolvida utilizando ASP.NET Core e segue uma arquitetura em camadas, separando Controllers, Models, DTOs, Mappers e acesso aos dados.

### Funcionalidades

- CRUD de Pessoas
- CRUD de Transações
- Relatório financeiro consolidado
- Aplicação de regras de negócio
- API REST
- Persistência utilizando Entity Framework Core

### Tecnologias

- ASP.NET Core
- C#
- Entity Framework Core
- SQLite
- Swagger

---

# 📂 Estrutura do projeto

```text
Expense-Control

│
├── expense-control-api
│   ├── Controllers
│   ├── Data
│   ├── DTOs
│   ├── Enums
│   ├── Mappers
│   ├── Models
│   └── Program.cs
│
└── expense-control-web
    ├── api
    ├── components
    ├── enums
    ├── mappers
    ├── styles
    ├── types
    └── App.tsx
```

---

# 🔄 Fluxo da aplicação

```text
Usuário

↓

React

↓

Services (Axios)

↓

API REST

↓

Controllers

↓

DTOs

↓

Models

↓

Entity Framework Core

↓

Banco de Dados

↓

Resposta da API

↓

Atualização da Interface
```

---

# 💡 Principais conceitos utilizados

## Front-end

- Componentização
- Reutilização de componentes
- React Hooks
- React Hook Form
- Consumo de APIs REST
- DTOs
- Mappers
- CSS Modules
- Organização em Services

---

## Back-end

- Controllers
- Entity Framework Core
- LINQ
- DTOs
- Mappers
- Relacionamentos 1:N
- Regras de negócio
- Injeção de Dependência
- REST API
- Swagger

---

# 🚀 Como executar

## 1. Clone o projeto

```bash
git clone https://github.com/vimathss/expense-control
```

---

## 2. Executando o Back-end

Entre na pasta da API

```bash
cd expense-control-api
```

Restaure os pacotes

```bash
dotnet restore
```

Execute

```bash
dotnet run
```

A API ficará disponível em

```
http://localhost:5042
```

O Swagger poderá ser acessado em

```
http://localhost:5042/swagger
```

---

## 3. Executando o Front-end

Entre na pasta

```bash
cd expense-control-web
```

Instale as dependências

```bash
npm install
```

Execute

```bash
npm run dev
```

A aplicação ficará disponível em

```
http://localhost:5173
```

---

# 📸 Demonstração

## Dashboard & Cadastro de Pessoas

<p align="center">
  <img src="./docs/print1.png" width="500" alt="Print Interface">
</p>

---



# 📚 Aprendizados

Durante o desenvolvimento deste projeto foram praticados diversos conceitos relacionados ao desenvolvimento Full Stack, incluindo:

- Arquitetura cliente-servidor
- Desenvolvimento de APIs REST
- Entity Framework Core
- Relacionamentos entre entidades
- DTOs e Mappers
- React Hooks
- Componentização
- Consumo de APIs
- Organização em camadas
- Boas práticas de tipagem com TypeScript

---

# 👨‍💻 Autor

**Vicente Matheus Collin Pedroso**

Desenvolvido como projeto de estudo e desafio técnico, com foco na aplicação de boas práticas de desenvolvimento Full Stack utilizando ASP.NET Core, React e TypeScript.