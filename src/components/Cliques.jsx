import { useState } from 'react'

import './estilo.css'

export default function Cliques() {
    const [cliques, setCliques] = useState(0);

    const addClique = () => {
        setCliques(prev => prev + 1)
    }

    return(
        <div className='container'>
            <h1>Contador de Cliques</h1>
            <h2>Quantidade de Cliques: {cliques}</h2>
            <button type="button" onClick={addClique}>Clique Aqui</button>
        </div>
    )
}