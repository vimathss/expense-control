using ExpenseControl.Api.Models;
using ExpenseControl.Api.DTOs;
namespace ExpenseControl.Api.Mappers;

public static class TransactionMapper
{
    public static Transaction ToEntity(CreateTransactionDto dto)
    {
        return new Transaction
        {
            Description = dto.Description,
            Value = dto.Value,
            Type = dto.Type,
            PersonId = dto.PersonId
        };
    }

    public static TransactionResponseDto ToResponse(Transaction transaction)
    {
        return new TransactionResponseDto
        {
            Id = transaction.Id,
            Description = transaction.Description,
            Value = transaction.Value,
            Type = transaction.Type,
            PersonId = transaction.PersonId
        };
    }

}