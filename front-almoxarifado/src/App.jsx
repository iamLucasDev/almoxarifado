
import './App.css'
import {Tables} from './componentes/Tables'
import {MovementProvider} from './context/MovementContext'

function App() {
  return (
    <MovementProvider> 
    <main>
      <header>
        <h1 className="titulo">Sistema almoxarifado</h1>
      </header>

      <div className="Container">

        <Tables/>
      </div>
    </main>
    </MovementProvider>
  )
}

export default App
