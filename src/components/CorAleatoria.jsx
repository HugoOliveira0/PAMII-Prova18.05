import { useState } from 'react'

import './estilo.css'

export default function CorAleatoria() {
    const [red, setRed] = useState(0);
    const [green, setGreen] = useState(0);
    const [blue, setBlue] = useState(0);

    const corAleatoria = () => {
        const R = Math.floor(Math.random() * 256);
        const G = Math.floor(Math.random() * 256);
        const B = Math.floor(Math.random() * 256);

        setRed(R);
        setGreen(G);
        setBlue(B);
    }

    const corDeFundo = `rgb(${red}, ${green}, ${blue})`;

    return(
        <div className='container'>
            <div style={{backgroundColor: corDeFundo}}>
                <h1>Sorteador de Cor</h1>
                <p>Cor Atual: {corDeFundo}</p>
                <button type="button" onClick={corAleatoria}>Mudar Cor</button>
            </div>
        </div>
    )
}