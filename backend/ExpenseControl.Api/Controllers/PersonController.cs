using ExpenseControl.Api.Data;
using ExpenseControl.Api.DTOs;
using ExpenseControl.Api.Mappers;
using ExpenseControl.Api.Enums;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
namespace ExpenseControl.Api.Controllers;

[ApiController]
[Route("api/people")]
public class PersonController : ControllerBase
{
    private readonly AppDbContext _context;
    public PersonController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public IActionResult GetAll()
    {
        var people = _context.People.ToList();
        var response = people
                .Select(PersonMapper.ToResponse)
                .ToList();

        return Ok(response);
    }

    [HttpGet("{id}")]
    public IActionResult GetById(Guid id)
    {
        var person = _context.People.Find(id);

        if (person == null)
        {
            return NotFound();
        }

        return Ok(PersonMapper.ToResponse(person));
    }

    [HttpPost]
    public IActionResult Create([FromBody] CreatePersonDto dto)
    {
        var newPerson = PersonMapper.ToEntity(dto);

        _context.People.Add(newPerson);
        _context.SaveChanges();

        var response = PersonMapper.ToResponse(newPerson);

        return CreatedAtAction(
            nameof(GetById),
            new { id = response.Id },
            response
        );
    }

    [HttpDelete("{id}")]
    public IActionResult Delete(Guid id)
    {
        var person = _context.People.Find(id);

        if (person == null)
        {
            return NotFound();
        }

        _context.People.Remove(person);
        _context.SaveChanges();

        return NoContent();
    }

    // End-point para buscar o Relatório Financeiro de todas pessoas
    [HttpGet("summary")]
    public IActionResult GetSumary()
    {
        var people = _context.People
                .Include(p => p.Transactions)
                .ToList();

        var summaries = new List<PersonSummaryDto>();

        foreach (var person in people) // Cria para cada pessoa um relatório individual
        {
            var personIncomes = person.Transactions.Where(transaction => transaction.Type == TransactionType.Income).Sum(transaction => transaction.Value);
            var personExpenses = person.Transactions.Where(transaction => transaction.Type == TransactionType.Expense).Sum(transaction => transaction.Value);

            var summary = PersonSummaryMapper.ToResponse(person, personIncomes, personExpenses);

            summaries.Add(summary);
        }

        var totalIncome = summaries.Sum(summary => summary.TotalIncome);
        var totalExpense = summaries.Sum(summary => summary.TotalExpense);
        
        var response = SummaryMapper.ToResponse(summaries, totalIncome, totalExpense);

        return Ok(response);
    }

}