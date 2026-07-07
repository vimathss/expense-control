/* ANOTAÇÕES

1. funções do comando: dotnet ef migrations add InitialCreate
    - Ler AppDbContext
    - Ler os DbSet<> -> Verificar as propriedades, entidades e relacionamentos
    - Gerar SQL
    - Criar uma Migration

2. funções do comando: dotnet ef database update
    - Verifica as Migrations
    - Faz comandos SQL
    - Gera o Banco de Dados (expensecontrol.db)

*/
using ExpenseControl.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace ExpenseControl.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options)
    {
    }

    public DbSet<Person> People { get; set; }

    public DbSet<Transaction> Transactions { get; set; }
}