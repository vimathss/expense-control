import { api } from "./axios";
import type { PersonResponse, CreatePersonRequest } from "../types/person";

export async function getPeople() {
    const response = await api.get<PersonResponse[]>("/people");
    return response.data;
}

export async function createPerson(person: CreatePersonRequest) {
    const response = await api.post<PersonResponse>("/people", person);
    return response.data;
}

export async function deletePerson(id: string) {
    await api.delete(`/people/${id}`);
    
}