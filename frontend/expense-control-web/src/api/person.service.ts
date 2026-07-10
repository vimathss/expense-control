import { api } from "./api";
import type { PersonResponse } from "../types/Person/person";
import type { CreatePersonRequest } from "../types/Person/createPerson";
import type { DashBoardSummaryResponse } from "../types/Summary (Relatório Financeiro)/dashboardSummary";

export async function getPeople() {
    const response = await api.get<PersonResponse[]>("/people");

    return response.data
}

export async function createPerson(data: CreatePersonRequest) {
    const response = await api.post<PersonResponse>("/people", data);

    return response.data;
}

export async function deletePerson(id: string) {
    const response = await api.delete<PersonResponse>(`/people/${id}`);

    return response.data;
}

export async function getFinancialSummary(): Promise<DashBoardSummaryResponse> {
    const response = await api.get<DashBoardSummaryResponse>("/people/summary")
    return response.data
}