import { PersonForm } from "./PersonForm";
import styles from "./PersonFormSection.module.css"

export function PersonFormSection() {
    return (
        <section className={styles.contentSection}>
            <PersonForm />
        </section>
    )
}