export interface PersonResponse{
    id: string;
    name: string;
    age: number;
}

export interface CreatePersonRequest{
    name: string;
    age: number;
}