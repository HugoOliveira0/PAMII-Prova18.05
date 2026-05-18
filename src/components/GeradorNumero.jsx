import { useState } from 'react';

import './estilo.css'

export default function GeradorNumero() {
    const [numero, setNumero] = useState(0);

    const gerarNumero = () => {
        const x = Math.floor(Math.random() * 100) + 1;
        setNumero(x);
    };

    return(
        <div className="container">
            <h2>Número Aleatório</h2>
            <h1>{numero}</h1>
            <button type="button" onClick={gerarNumero}>Gerador</button>
        </div>
    )
}