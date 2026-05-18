import { useState } from 'react'

import './estilo.css'

export default function Contador(){
    const [numero, setNumero] = useState(0);

    const menosContador = () => {
        const x = numero - 1;
        setNumero(x);
    };
        const maisContador = () => {
        const x = numero + 1;
        setNumero(x);
    };
        const zerarContador = () => {
        const x = 0;
        setNumero(x);
    };

    return(
        <div className='container'>

            <h1>Contador</h1>
            <h2>{numero}</h2>

            <div className="actions">
              <button type="button" onClick={menosContador}>[ - ]</button>
              <button type="button" onClick={maisContador}>[ + ]</button>
              <button type="button" onClick={zerarContador}>Zerar</button>
            </div>

        </div>
    )
}