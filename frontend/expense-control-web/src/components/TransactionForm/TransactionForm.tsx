import { useForm } from "react-hook-form"
import { useState, useEffect } from "react";
import { TextInput } from "../TextInput/TextInput";
import { Button } from "../Button/Button";
import { createTransaction } from "../../api/transaction.service";
import type { CreateTransactionRequest } from "../../types/Transaction/createTransaction";
import type { PersonResponse } from "../../types/Person/person";
import { getPeople } from "../../api/person.service";
import { TransactionType } from "../../types/Transaction/transactionType";
import styles from "./TransactionForm.module.css"
import axios from "axios";

export function TransactionForm() {
    const { register, handleSubmit, reset, formState: { errors } } = useForm<CreateTransactionRequest>()
    const [people, setPeople] = useState<PersonResponse[]>([])

    async function loadPeople() {
        const data = await getPeople()
        setPeople(data)
    }

    async function onSubmit(data: CreateTransactionRequest) {
        console.log(data)
        try {
            await createTransaction(data)
            reset()
            alert("Transação criada com sucesso!")
        } catch (error) {
            
            if (axios.isAxiosError(error)) {
                alert("ERRO: " + error.response?.data)
            }
            console.log(error)
        }

    }

    useEffect(() => {
        loadPeople();
    }, [])

    return (
        <form onSubmit={handleSubmit(onSubmit)} className={styles.formConteiner}>
            <TextInput
                label="Descrição da transação"
                placeholder="Ex: Conta de Luz"
                error={errors.description?.message}
                {...register("description", { required: "Insira uma descrição válida" })}
            />

            <TextInput
                label="Valor da Transação"
                placeholder="Ex: 120"
                error={errors.value?.message}
                type="number"
                {...register("value", {
                    valueAsNumber: true,
                    min: {
                        value: 0,
                        message: "Valor inválido: Apenas aceito valores positivos"
                    },
                    required: "Insira um valor válido"

                })}
            />

            <select {...register("personId")}>
                <option value="">
                    Selecione uma pessoa
                </option>
                {people.map(person => (
                    <option
                        key={person.id}
                        value={person.id}
                    >
                        {person.name}
                    </option>
                ))}
            </select>

            <select
                {...register("type", {
                    valueAsNumber: true,

                })}
            >

                <option value={TransactionType.Expense}>
                    Despesa
                </option>

                <option value={TransactionType.Income}>
                    Receita
                </option>

            </select>




            <Button text="Cadastrar" type="submit" />

        </form>

    )
}