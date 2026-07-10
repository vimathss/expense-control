
import { Dashboard } from "./components/Dashboard/Dashboard"
import { PersonForm } from "./components/PersonForm/PersonForm"
import { TransactionForm } from "./components/TransactionForm/TransactionForm"

function App() {

  

  return(
      <div>
        <PersonForm></PersonForm>
        <TransactionForm></TransactionForm>
        <Dashboard></Dashboard>
        
      </div>
  )
}

export default App
