import Contador from './components/Contador.jsx'
import GeradorNumero from './components/GeradorNumero.jsx'
import Tema from './components/Tema.jsx'
import Relogio from './components/Relogio.jsx'

import 'bootstrap/dist/css/bootstrap.min.css'
import './estilo.css'


export default function MiniPainel() {
    return(    
        <div className='mini-painel'>
            <header className='mini-painel__header'>
                <p className='mini-painel__subtitle'>Exercício 10</p>
                <h1>Mini Painel React</h1>
                <p className='mini-painel__text'>
                    Juntando Contador, Relógio, Gerador de Número e Tema em um único projeto.
                </p>
            </header>

            <main className='mini-painel__grid'>
                <Contador />
                <Relogio />
                <GeradorNumero />
                <Tema />
            </main>
        </div>
    )
}