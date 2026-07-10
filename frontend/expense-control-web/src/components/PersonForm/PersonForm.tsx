import { useState } from "react";
import { TextInput } from "../TextInput/TextInput";
import { Button } from "../Button/Button";
import { createPerson } from "../../api/person.service";
import { PersonMapper } from "../../mappers/PersonMapper";

export interface PersonFormData{
    name: string;
    age: string;
}

export function PersonForm(){
    const [name, setName] = useState("")
    const [age, setAge] = useState("")

    async function  handleSubmit(event: React.SubmitEvent) {
        event.preventDefault()

        const createdPerson = await createPerson(PersonMapper.toRequest({name, age}))
        alert(createPerson)

        setName("")
        setAge("")

        
    }

    return(
        <form onSubmit={handleSubmit}>
            <TextInput
                label="Nome"
                error="Insira um nome válido"
                placeHolder="Digite seu nome"
                value={name}
                onChange={setName}
            />

            <TextInput
                label="Idade"
                error="Insira uma idade válido"
                placeHolder="Digite sua idade"
                value={age}
                onChange={setAge}
                type="number"
            />

            <Button text="Cadastrar" type="submit"/>

        </form>

    )
}