import { Table } from "./Table";
import { getTransaction } from "../../api/transaction.service";
import type { TransactionResponse } from "../../types/Transaction/transaction";
import { useState, useEffect } from "react";


export function TransactionTable() {

    const [transactions, setTransactions] = useState<TransactionResponse[]>([])
    const columns = [
        {
            title: "Id",
            render: (dados: TransactionResponse) => dados.id,
        },
        {
            title: "Descrição",
            render: (dados: TransactionResponse) => dados.description,
        },
        {
            title: "Valor",
            render: (dados: TransactionResponse) => dados.value,
        },
        {
            title: "Tipo",
            render: (dados: TransactionResponse) => dados.type,
        },
        {
            title: "Id da Pessoa",
            render: (dados: TransactionResponse) => dados.personId,
        },
    ];

    useEffect(() => {
        async function loadPeople() {
            const dados = await getTransaction()
            setTransactions(dados)
        }
        loadPeople()
    }, [])

    return (
        <Table
            columns={columns}
            data={transactions}
        />
    )
}