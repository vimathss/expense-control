import styles from "./styles/App.module.css"
import { DashboardSection } from "./components/Dashboard/DashboardSection"
import { PersonFormSection } from "./components/PersonForm/PersonFormSection"
import { TransactionFormSection } from "./components/TransactionForm/TransactionFormSection"

function App() {



  return (
    <div className={styles.app}>

      <DashboardSection />
      <PersonFormSection />
      <TransactionFormSection/>
 
    </div>
  )
}

export default App
