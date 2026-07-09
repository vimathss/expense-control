using ExpenseControl.Api.Models;
using ExpenseControl.Api.DTOs;
namespace ExpenseControl.Api.Mappers;

public static class PersonSummaryMapper
{
    public static PersonSummaryDto ToResponse(
        Person person, 
        decimal income,
        decimal expense
        )
    {
        return new PersonSummaryDto
        {
            Id = person.Id,
            Name = person.Name,
            Age = person.Age,
            TotalIncome = income,
            TotalExpense = expense,
            Balance = income - expense

        };
    }

}