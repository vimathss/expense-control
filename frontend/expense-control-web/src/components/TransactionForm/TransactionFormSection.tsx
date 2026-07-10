import { TransactionTable } from "../Table/TransactionTable";
import { TransactionForm } from "./TransactionForm";
import styles from "./TransactionFormSection.module.css"

export function TransactionFormSection() {
    return (
        <section className={styles.contentSection}>
            <aside className={styles.formSide}>
                <h2>Cadastrar Transações</h2>
                <TransactionForm />
            </aside>
            <aside className={styles.tableSide}>
                <div className={styles.tableConteiner}>
                    <TransactionTable />
                </div>
            </aside>
        </section>
    )
}