import type { TransactionType } from "./transactionType"

export interface CreateTransactionRequest{
    description: string
    value: number
    type: TransactionType
    personId: string
} 

