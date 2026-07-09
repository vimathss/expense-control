using ExpenseControl.Api.Data;
using ExpenseControl.Api.Models;
using Microsoft.AspNetCore.Mvc;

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
        return Ok(people);
    }

    [HttpGet("{id}")]
    public IActionResult GetById(Guid id)
    {
        var person = _context.People.Find(id);

        if (person == null)
        {
            return NotFound();
        }

        return Ok(person);
    }

    [HttpPost]
    public IActionResult Create(Person person)
    {
        _context.People.Add(person);
        _context.SaveChanges();



        return CreatedAtAction(
            nameof(GetById),
            new { id = person.Id },
            person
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



}