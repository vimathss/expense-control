namespace ExpenseControl.Api.DTOs;

public class SummaryResponseDto
{
    public List<PersonSummaryDto> People {get; set;} = [];
    public decimal TotalIncome { get; set; }
    public decimal TotalExpense { get; set; }
    public decimal TotalBalance { get; set; }

}
