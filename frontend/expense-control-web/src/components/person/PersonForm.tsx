import { useState } from "react";
import type { CreatePersonRequest } from "../../types/person";
import { createPerson } from "../../api/person.api";
import FormButton from "../FormButton";

const [name, setName] = useState("");
const [age, setAge] = useState(0);

const handleSubmit = async() => {
    const person: CreatePersonRequest = {
        name,
        age
    };

    await createPerson(person);

    setName("");
    setAge(0);
}

export default function PersonForm(){
    return(
        <form>
            <FormButton label="Cadastrar pessoa" onClick={handleSubmit}/>

        </form>
    )
}