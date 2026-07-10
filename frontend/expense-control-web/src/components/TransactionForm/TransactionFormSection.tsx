import { TransactionForm } from "./TransactionForm";
import styles from "./TransactionFormSection.module.css"

export function TransactionFormSection(){
    return (
        <section className={styles.contentSection}>
            <TransactionForm />
        </section>
    )
}