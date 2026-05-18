import { useState, useEffect } from 'react';

import './estilo.css'

export default function Relogio(){
    const [hora, setHora] = useState(new Date().toLocaleTimeString('pt-BR'));

    useEffect (() => {
        const intervalo = setInterval(() => {
            const novaHora = new Date().toLocaleTimeString('pt-BR');
            setHora(novaHora);
        }, 1000) 

        return() => clearInterval(intervalo);

    }, []);

    return (
    <div className="container">
        <h1>Hora Atual</h1>
        <h3>{hora}</h3>
    </div>
  );
}