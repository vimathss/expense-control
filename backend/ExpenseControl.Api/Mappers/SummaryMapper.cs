using ExpenseControl.Api.Models;
using ExpenseControl.Api.DTOs;
namespace ExpenseControl.Api.Mappers;

public static class SummaryMapper
{
    public static SummaryResponseDto ToResponse(
        List<PersonSummaryDto> summaries, // Lista de Relatórios Financeiros individuais
        decimal totalIncome, // Valor total de transações de renda de todas pessoas
        decimal totalExpense // Valor total de transações de despesas de todas pessoas
        )
    {
        return new SummaryResponseDto
        {
            People = summaries,
            TotalIncome = totalIncome,
            TotalExpense = totalExpense,
            TotalBalance = totalIncome - totalExpense
        };
    }

}