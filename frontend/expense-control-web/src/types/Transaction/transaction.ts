import type { TransactionType } from "./transactionType"

export interface TransactionResponse{
    id: string
    description: string
    value: number
    type: TransactionType
    personId: string
} 

