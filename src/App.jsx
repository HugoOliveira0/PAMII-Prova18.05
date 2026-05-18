import Contador from './components/Contador.jsx'
import GeradorNumero from './components/GeradorNumero.jsx'
import Tema from './components/Tema.jsx'
import ExibirOcultar from './components/ExibirOcultar.jsx'
import Relogio from './components/Relogio.jsx'
import Cronometro from './components/Cronometro.jsx'
import Cliques from './components/Cliques.jsx'
import CorAleatoria from './components/CorAleatoria.jsx'
import Saudacao from './components/SaudacaoDinamica.jsx'

function App() {
  return (
    <div className='App'>
      <Contador />
      <GeradorNumero />
      <Tema />
      <ExibirOcultar />
      <Relogio />
      <Cronometro />
      <Cliques />
      <CorAleatoria />
      <Saudacao />
    </div>
  )
}

export default App
