import { Table } from "./Table";
import { deletePerson, getPeople } from "../../api/person.service";
import type { PersonResponse } from "../../types/Person/person";
import { useState, useEffect } from "react";




export function PersonTable() {
    async function loadPeople() {
        const dados = await getPeople()
        setPersons(dados)
    }

    async function handleDelete(id: string) {
        try {
            await deletePerson(id);
            await loadPeople();

        } catch (error) {
            console.error(error);
        }
    }
    const [persons, setPersons] = useState<PersonResponse[]>([])
    const columns = [
        {
            title: "Id",
            render: (dados: PersonResponse) => dados.id,
        },
        {
            title: "Nome",
            render: (dados: PersonResponse) => dados.name,
        },
        {
            title: "Idade",
            render: (dados: PersonResponse) => dados.age,
        },
        {
            title: "Ações",
                render: (person: PersonResponse) => (
                <button onClick={() => handleDelete(person.id)} style={{ backgroundColor: 'red', color: 'white', padding: 5 }}> 
                    Excluir
                </button>
            ),
        },
    ];

    useEffect(() => { loadPeople() }, [])

    return (
        <Table
            columns={columns}
            data={persons}
        />
    )
}