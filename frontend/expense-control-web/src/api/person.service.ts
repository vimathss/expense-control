import { api } from "./api";
import type { PersonResponse } from "../types/person";
import type { CreatePersonRequest } from "../types/createPerson";

export async function getPeople() {
    const response = await api.get<PersonResponse[]>("/people");

    return response.data
}

export async function createPerson(data: CreatePersonRequest) {
    const response = await api.post<PersonResponse>("/people", data);

    return response.data;
}