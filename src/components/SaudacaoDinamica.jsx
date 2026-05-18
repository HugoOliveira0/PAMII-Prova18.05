import { useState } from 'react';

import './estilo.css'

const obterSaudacao = () => {
    const h = new Date().getHours();
    if (h >= 5 && h < 12) return 'Bom dia 🌅';
    if (h >= 12 && h < 18) return 'Boa tarde ☀️';
    return 'Boa noite 🌙';
};

export default function Saudacao() {
    const [saudacao, setSaudacao] = useState(obterSaudacao());

    return (
        <div className="container">
            <h1>{saudacao}</h1>
        </div>
    );
}