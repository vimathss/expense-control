import type{ PersonSummaryResponse } from "./personSummary";

export interface DashBoardSummaryResponse{
    people: PersonSummaryResponse[]
    totalIncome: number
    totalExpense: number
    totalBalance: number
}