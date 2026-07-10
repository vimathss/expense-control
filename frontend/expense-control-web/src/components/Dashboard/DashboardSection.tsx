import { Dashboard } from "./Dashboard"
import styles from "./DashboardSection.module.css"

export function DashboardSection() {
    return (
        <section className={styles.contentSection}>
            <h1>Relatório Financeiro</h1>
            <Dashboard />
        </section>
    )
}