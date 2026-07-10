import { useState } from "react"
import { TextInput } from "./components/TextInput/TextInput"

function App() {

  const [name, setName] = useState("")
  const [age, setAge] = useState("")

  return(
      <div>
        <TextInput
          label="Nome"
          error="Insira um nome válido"
          placeHolder="Digite seu nome"
          value={name}
          onChange={setName}
        />
        <p>
            Nome digitado: {name}
        </p>

        <TextInput
          label="Idade"
          error="Insira uma idade válido"
          placeHolder="Digite sua idade"
          value={age}
          onChange={setAge}
          type="number"
        />
        <p>
            Idade digitado: {age}
        </p>
      </div>

      
  )
}

export default App
