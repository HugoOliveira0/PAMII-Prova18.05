import { useState } from 'react'

import './estilo.css'

export default function Tema(){
    const [claro, setClaro] = useState(true);

    const trocarTema = () => {
        setClaro(!claro);
    }

    return(
        <div className='container'>
            <div className={claro ? 'fundo-claro' : 'fundo-escuro'}>
                <h1>O Tema Atual é: {claro ? "Claro" : "Escuro"}</h1>
            </div>
            
            <button type='button' onClick={trocarTema}>Trocar Tema</button>
        </div>
    )
}