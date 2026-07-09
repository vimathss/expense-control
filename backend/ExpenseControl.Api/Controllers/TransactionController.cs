using ExpenseControl.Api.Models;
using ExpenseControl.Api.Enums;
using ExpenseControl.Api.Data;
using ExpenseControl.Api.Mappers;
using ExpenseControl.Api.DTOs;
using Microsoft.AspNetCore.Mvc;

namespace ExpenseControl.Api.Controllers;

[ApiController]
[Route("api/transactions")]
public class TransactionController: ControllerBase
{
    private readonly AppDbContext _context;

    public TransactionController(AppDbContext context)
    {
        _context = context;
    }
    
    [HttpPost]
    public IActionResult Create([FromBody] CreateTransactionDto dto)
    {
        // REGRA DE NEGÓCIO: Verifica se a pessoa da transação existe
        var person = _context.People.Find(dto.PersonId);
        if (person == null)
        {
            return NotFound("Pessoa não encontrada");
        }

        // REGRA DE NEGÓCIO: Menores de 18 anos não podem ter transações do tipo "RENDA"
        if(person.Age < 18 && dto.Type == TransactionType.Income)
        {
            return BadRequest("Menores de idade só podem cadastrar despesas");
        }

        var newTransaction = TransactionMapper.ToEntity(dto);
        _context.Transactions.Add(newTransaction);
        _context.SaveChanges();

        return Created(string.Empty, TransactionMapper.ToResponse(newTransaction));
    }

    [HttpGet]
    public IActionResult GetAll()
    {
        var transactions = _context.Transactions.ToList();
        return Ok(transactions);
    }


}