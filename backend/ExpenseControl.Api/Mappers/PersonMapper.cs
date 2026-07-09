using ExpenseControl.Api.Models;
using ExpenseControl.Api.DTOs;
namespace ExpenseControl.Api.Mappers;

public static class PersonMapper
{
    public static Person ToEntity(CreatePersonDto dto)
    {
        return new Person
        {
            Name = dto.Name,
            Age = dto.Age
        };
    }

    public static PersonResponseDto ToResponse(Person person)
    {
        return new PersonResponseDto
        {
            Id = person.Id,
            Name = person.Name,
            Age = person.Age

        };
    }

}