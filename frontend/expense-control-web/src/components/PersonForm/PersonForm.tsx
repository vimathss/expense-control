import {useForm} from "react-hook-form"
import { TextInput } from "../TextInput/TextInput";
import { Button } from "../Button/Button";
import { createPerson } from "../../api/person.service";
import type { CreatePersonRequest } from "../../types/createPerson";

export interface PersonFormData{
    name: string;
    age: string;
}


export function PersonForm(){
    const {register, handleSubmit, reset} = useForm<CreatePersonRequest>()

    async function onSubmit(data: CreatePersonRequest) {
        await createPerson(data)

        reset()
        
    }

    return(
        <form onSubmit={handleSubmit(onSubmit)}>
            <TextInput
                label="Nome"
                error="Insira um nome válido"
                {...register("name")}
            />

            <TextInput
                label="Idade"
                error="Insira uma idade válido"
                type="number"
                {...register("age",{
                    valueAsNumber: true
                })}
            />

            <Button text="Cadastrar" type="submit"/>

        </form>

    )
}