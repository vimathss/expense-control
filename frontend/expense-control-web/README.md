# Expense Control Web

Interface web desenvolvida para o desafio técnico **Expense Control**, responsável por consumir a API REST da aplicação e fornecer uma interface intuitiva para gerenciamento de pessoas, transações financeiras e visualização de relatórios.

A aplicação foi desenvolvida utilizando React e TypeScript, seguindo uma arquitetura organizada em componentes reutilizáveis, separação de responsabilidades e integração com uma API ASP.NET Core.

---

## 🚀 Funcionalidades

- Cadastro de pessoas
- Cadastro de transações
- Validação de regras de negócio através da API
- Listagem do relatório financeiro
- Dashboard com:
  - Receitas por pessoa
  - Despesas por pessoa
  - Saldo individual
  - Totais gerais
- Consumo de API REST utilizando Axios
- Componentes reutilizáveis
- Organização em Services, DTOs, Mappers e Types

---

## 📷 Interface

<p align="center">
  <img src="./src/assets//img/print.png" width="500" alt="Print Interface">
</p>


---

## 🛠 Tecnologias utilizadas

### Front-end

- React
- TypeScript
- Vite
- React Hook Form
- Axios
- CSS Modules

### Ferramentas

- Visual Studio Code
- Git
- GitHub
- npm

---

## 📂 Estrutura do projeto

```
src
│
├── api
│   ├── api.ts
│   └── person.service.ts
│
├── components
│   ├── Button
│   ├── Dashboard
│   ├── PersonForm
│   ├── Select
│   └── TextInput
│
├── styles
│
├── types
│
├── App.tsx
└── main.tsx
```

---

## 🏛 Arquitetura

O projeto foi organizado buscando separar as responsabilidades de cada camada.

### Components

Responsáveis apenas pela interface da aplicação.

Cada componente possui sua própria responsabilidade e pode ser reutilizado em diferentes partes do sistema.

Exemplos:

- TextInput
- Select
- Button
- Dashboard
- PersonForm

---

### API

Centraliza toda comunicação com o back-end utilizando Axios.

Exemplo:

- Buscar relatório financeiro
- Criar pessoas
- Criar transações

---

### Types

Define os contratos utilizados pela aplicação.

São representações dos DTOs enviados e recebidos pela API.

---

### Mappers

Responsáveis por converter dados entre diferentes modelos quando necessário.

Essa camada facilita futuras alterações na API sem impactar diretamente os componentes da interface.

---

## 🔄 Fluxo da aplicação

```text
Usuário

↓

Formulário React

↓

React Hook Form

↓

Service (Axios)

↓

API ASP.NET Core

↓

Banco de Dados

↓

Resposta

↓

Atualização da Interface
```

---

## 🎯 Boas práticas utilizadas

- Componentização
- Reutilização de componentes
- Separação entre UI e lógica de negócio
- Tipagem completa com TypeScript
- Organização em camadas
- CSS Modules
- Consumo centralizado da API
- Utilização de DTOs
- Mappers para conversão de dados

---

## ⚙️ Como executar

### Clone o projeto

```bash
git clone https://github.com/vimathss/expense-control
```

### Instale as dependências

```bash
npm install
```

### Execute a aplicação

```bash
npm run dev
```

A aplicação estará disponível em:

```
http://localhost:5173
```

---

## 🔗 Integração

Esta aplicação consome a API do projeto **Expense Control API**, desenvolvida em ASP.NET Core.

Antes de executar o front-end, certifique-se de que a API esteja em execução.

---

## 👨‍💻 Autor

**Vicente Matheus Collin Pedroso**
