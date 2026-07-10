import type { DashBoardSummaryResponse } from "../../types/Summary (Relatório Financeiro)/dashboardSummary";
import { getFinancialSummary } from "../../api/person.service";
import { useEffect, useState } from "react";

export function Dashboard() {
    const [dashboard, setDashboard] = useState<DashBoardSummaryResponse | null>(null)

    useEffect(() => {
        async function loadSummary() {
            const dados = await getFinancialSummary()
            setDashboard(dados)
        }
        loadSummary()
    }, [])

    if(!dashboard){
        return(
            <div className="conteiner">
                <p>Carregando...</p>
            </div>
        )
    }

    return (
        <div className="conteiner">
            <table>
                <thead>
                    <tr>
                        <th>Nome</th>
                        <th>Idade</th>
                        <th>Receitas</th>
                        <th>Despesas</th>
                        <th>Saldo</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        dashboard.people.map(person => (
                            <tr key={person.id}>
                                <td>{person.name}</td>
                                <td>{person.age}</td>
                                <td>R$ {person.totalIncome}</td>
                                <td>R$ {person.totalExpense}</td>
                                <td>R$ {person.balance}</td>
                            </tr>
                        ))
                    }
                    <tr key="total">
                                <td>Total</td>
                                <td>-</td>
                                <td>R$ {dashboard.totalIncome}</td>
                                <td>R$ {dashboard.totalExpense}</td>
                                <td>R$ {dashboard.totalBalance}</td>
                            </tr>
                </tbody>

            </table>
        </div>

    )
}