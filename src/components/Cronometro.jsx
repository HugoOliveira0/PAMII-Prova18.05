import { useState, useEffect } from 'react'

import './estilo.css'

export default function Cronometro(){
    const [segundos, setSegundos] = useState(0)
    const [ativo, setAtivo] = useState(false);

    const formatarTempo = (totalSegundos) => {
        
    const horas = Math.floor(totalSegundos / 3600);
    const minutos = Math.floor((totalSegundos % 3600) / 60);
    const segundos = totalSegundos % 60;

    // O String() transforma o número em texto para podermos usar o padStart
    const h = String(horas).padStart(2, '0');
    const m = String(minutos).padStart(2, '0');
    const s = String(segundos).padStart(2, '0');

    return `${h}:${m}:${s}`;
    };

    useEffect (() => {
        let intervalo = null;

        if (ativo){
            intervalo = setInterval(() => {
                setSegundos(prev => prev + 1);
            }, 1000)
        }
        else{
            clearInterval(intervalo)
        }

        return () => clearInterval(intervalo);
    }, [ativo]);    

    const iniciar = () => setAtivo(true);
    const parar = () => setAtivo(false);
    const zerar = () => {
        setAtivo(false);
        setSegundos(0);
    }

    return(
        <div className='container'>
            <h1>Cronômetro</h1>
            <h2>{formatarTempo(segundos)}</h2>
            <button type="button" onClick={iniciar}>Iniciar</button>
            <button type="button" onClick={parar}>Parar</button>
            <button type="button" onClick={zerar}>Zerar</button>
        </div>
    )
}