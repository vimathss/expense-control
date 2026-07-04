using ExpenseControl.Api.Enums;
namespace ExpenseControl.Api.Models;

public class Transaction{
    public Guid Id {get; set;}
    public string Description{get; set;} = string.Empty;
    public decimal Value{get; set;}
    public TransactionType Type{get; set;}
    public Guid PersonId{get; set;} // Foreign Key para Relacionamento no Banco
    public Person Person{get; set;} = null!; // Navigation Property para Relacionamento em Memória

}