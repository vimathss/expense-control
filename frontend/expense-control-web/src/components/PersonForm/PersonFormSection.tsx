import { PersonTable } from "../Table/PersonTable";
import { PersonForm } from "./PersonForm";
import styles from "./PersonFormSection.module.css"

export function PersonFormSection() {
    return (
        <section className={styles.contentSection}>
            <aside className={styles.formSide}>
                <h2>Cadastrar Pessoas</h2>
                <PersonForm />
            </aside>
            <aside className={styles.tableSide}>
                <PersonTable/>
            </aside>
        </section>
    )
}