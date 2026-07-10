import { api } from "./api";
import type { TransactionResponse } from "../types/Transaction/transaction";
import type { CreateTransactionRequest } from "../types/Transaction/createTransaction";

export async function getTransaction() {
    const response = await api.get<TransactionResponse[]>("/transactions");

    return response.data
}

export async function createTransaction(data: CreateTransactionRequest) {
    const response = await api.post<TransactionResponse>("/transactions", data);

    return response.data;
}
