# Expense Control API

API REST desenvolvida em **ASP.NET Core 8** para gerenciamento de gastos residenciais. O sistema permite cadastrar pessoas, registrar transações financeiras e gerar um relatório consolidado contendo receitas, despesas e saldo de cada pessoa, além dos totais gerais.

Este projeto foi desenvolvido como parte de um desafio técnico, priorizando uma arquitetura simples, organizada e de fácil manutenção.

---

# Funcionalidades

## Cadastro de Pessoas

- Criar pessoas
- Listar pessoas
- Buscar pessoa por ID
- Remover pessoa

### Regras

- Cada pessoa possui:
  - Id único (GUID)
  - Nome
  - Idade

- Ao remover uma pessoa, todas as suas transações são removidas automaticamente (Cascade Delete).

---

## Cadastro de Transações

- Criar transações
- Listar transações
- Buscar transação por ID

Cada transação possui:

- Id único
- Descrição
- Valor
- Tipo (Receita ou Despesa)
- Pessoa responsável

### Regras de negócio

- A pessoa informada deve existir.
- Pessoas menores de 18 anos podem cadastrar apenas despesas.
- O relacionamento entre Pessoa e Transação é de **1:N (Um para Muitos)**.

---

## Relatório Financeiro

O sistema disponibiliza um endpoint responsável por gerar um resumo financeiro contendo:

Para cada pessoa:

- Total de Receitas
- Total de Despesas
- Saldo

Ao final:

- Total Geral de Receitas
- Total Geral de Despesas
- Saldo Geral

Toda a agregação é realizada no back-end utilizando LINQ, mantendo o front-end responsável apenas pela apresentação das informações.

---

# Tecnologias Utilizadas

## Plataforma

- .NET 8
- ASP.NET Core Web API

## Banco de Dados

- SQLite

## ORM

- Entity Framework Core

## Documentação

- Swagger / OpenAPI

## Persistência

- Entity Framework Migrations

---

# Arquitetura

O projeto foi organizado buscando separar responsabilidades entre persistência, regras de apresentação e comunicação HTTP.

```
ExpenseControl.Api
│
├── Controllers
│   ├── PersonController.cs
│   └── TransactionController.cs
│
├── Data
│   └── AppDbContext.cs
│
├── DTOs
│   ├── Person
│   ├── Transaction
│   └── Summary
│
├── Enums
│
├── Mappers
│   ├── PersonMapper.cs
│   └── TransactionMapper.cs
│
├── Migrations
│
├── Models
│   ├── Person.cs
│   └── Transaction.cs
│
├── Program.cs
│
└── appsettings.json
```

---

# Organização das Camadas

## Models

Representam as entidades persistidas no banco de dados.

São utilizadas exclusivamente pelo Entity Framework.

Exemplos:

- Person
- Transaction

---

## DTOs (Data Transfer Objects)

Responsáveis pela comunicação entre cliente e API.

Os DTOs impedem que as entidades do banco sejam expostas diretamente, além de evitar problemas de serialização causados pelos relacionamentos entre entidades.

O projeto utiliza DTOs distintos para:

- Criação
- Resposta
- Relatórios

---

## Mappers

Responsáveis por converter objetos entre DTOs e entidades.

Exemplo:

```
CreatePersonDto

↓

Person

↓

PersonResponseDto
```

Essa abordagem mantém os Controllers mais simples e evita duplicação de código.

---

## Controllers

Responsáveis apenas por:

- Receber requisições HTTP
- Validar entrada quando necessário
- Chamar a camada de persistência
- Retornar respostas HTTP

Os Controllers não expõem diretamente as entidades do banco.

---

## Data

Contém o `AppDbContext`, responsável por configurar:

- Entidades
- Relacionamentos
- Banco SQLite
- DbSets
- Cascade Delete

---

# Relacionamentos

O sistema utiliza um relacionamento **One-To-Many**.

```
Person

↓

Transactions

↓

Transaction
```

Uma pessoa pode possuir várias transações.

Cada transação pertence obrigatoriamente a uma única pessoa.

---

# Banco de Dados

O banco é criado utilizando **Entity Framework Migrations**.

As migrations mantêm um histórico de alterações no banco de dados, permitindo recriar toda a estrutura da aplicação a partir do código.

---

# Principais Conceitos Utilizados

Durante o desenvolvimento foram utilizados diversos recursos da plataforma .NET.

## Entity Framework Core

ORM responsável por realizar o mapeamento entre objetos C# e tabelas do banco.

---

## LINQ

Utilizado para consultas e agregações.

Principais operações utilizadas:

- Select
- Where
- Sum
- Include
- ToList

Esses recursos foram utilizados principalmente para geração do relatório financeiro.

---

## Include()

Responsável por carregar relacionamentos entre entidades.

Exemplo:

```
Person

↓

Transactions
```

Permitindo acessar todas as transações de cada pessoa sem realizar consultas adicionais.

---

## Migrations

As Migrations registram todas as alterações estruturais realizadas no banco.

Após alterações nas entidades, novas migrations podem ser geradas utilizando:

```bash
dotnet ef migrations add NomeDaMigration
```

Aplicando as alterações:

```bash
dotnet ef database update
```

---

# Endpoints

## Pessoas

| Método | Endpoint | Descrição |
|---------|----------|-----------|
| GET | /api/people | Lista todas as pessoas |
| GET | /api/people/{id} | Busca pessoa por ID |
| POST | /api/people | Cria uma pessoa |
| DELETE | /api/people/{id} | Remove uma pessoa |

---

## Transações

| Método | Endpoint | Descrição |
|---------|----------|-----------|
| GET | /api/transactions | Lista todas as transações |
| GET | /api/transactions/{id} | Busca transação por ID |
| POST | /api/transactions | Cria uma transação |

---

## Relatório

| Método | Endpoint | Descrição |
|---------|----------|-----------|
| GET | /api/people/summary | Retorna o relatório financeiro consolidado |

---

# Como executar

## Clonar o projeto

```bash
git clone https://github.com/vimathss/expense-control
```

---

## Acessar o projeto

```bash
cd backend/ExpenseControl.Api
```

---

## Restaurar dependências

```bash
dotnet restore
```

---

## Aplicar as migrations

```bash
dotnet ef database update
```

---

## Executar a aplicação

```bash
dotnet run
```

A API ficará disponível em:

```
https://localhost:xxxx
```

---

# Melhorias Futuras

Algumas melhorias que podem ser implementadas em uma evolução do projeto:

- Camada de Services
- Repository Pattern
- Testes unitários
- Autenticação e autorização
- Docker
- Paginação
- Filtros de pesquisa
---

# Autor

Desenvolvido por **Vicente Matheus Collin Pedroso**.