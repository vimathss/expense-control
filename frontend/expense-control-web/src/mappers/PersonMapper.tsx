import type { CreatePersonRequest } from "../types/Person/createPerson";
import type { PersonFormData } from "../components/PersonForm/PersonForm";

export class PersonMapper{
    static toRequest(data: PersonFormData): CreatePersonRequest{
        return{
            name: data.name.trim(),
            age: Number(data.age)
        }
    }
}