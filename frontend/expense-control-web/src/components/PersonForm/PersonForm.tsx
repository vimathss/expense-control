import { useForm } from "react-hook-form"
import { TextInput } from "../TextInput/TextInput";
import { Button } from "../Button/Button";
import { createPerson } from "../../api/person.service";
import axios from "axios";
import styles from "./PersonForm.module.css"
import type { CreatePersonRequest } from "../../types/Person/createPerson";

export interface PersonFormData {
    name: string;
    age: string;
}


export function PersonForm() {
    const { register, handleSubmit, reset, formState: { errors } } = useForm<CreatePersonRequest>()

    async function onSubmit(data: CreatePersonRequest) {
        try {
            await createPerson(data)
            reset()
            alert("Pessoa criada com sucesso!")

        } catch (error) {
            if (axios.isAxiosError(error)) {
                alert("ERRO: " + error.response?.data)
            }
            console.log(error)
        }


    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className={styles.formConteiner}>
            <TextInput
                label="Nome"
                placeholder="Ex: Vicente Pedroso"
                error={errors.name?.message}
                {...register("name", { required: "Insira um nome válido" })}
            />

            <TextInput
                label="Idade"
                error={errors.age?.message}
                placeholder="Ex: 19"
                type="number"
                {...register("age", {
                    valueAsNumber: true,
                    min: {
                        value: 0,
                        message: "Idade inválida: Apenas aceito idades maiores que 0"
                    },
                    max: {
                        value: 100,
                        message: "Idade inválida: Apenas aceito idades menores que 100"
                    },
                    required: "Insira uma idade válida"

                })}
            />

            <Button text="Cadastrar" type="submit" />

        </form>

    )
}