using ExpenseControl.Api.Enums;

namespace ExpenseControl.Api.DTOs;

public class TransactionResponseDto
{
    public Guid Id {get; set;}
    public string Description {get; set;} = string.Empty;
    public decimal Value {get; set;}
    public TransactionType Type {get; set;}
    public Guid PersonId {get; set;}
    
}
