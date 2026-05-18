import { useState } from 'react'

import './estilo.css'

export default function ExibirOcultar(){
    const [mostrar, setMostrar] = useState(true);

    const trocar = () =>{
        setMostrar(!mostrar)
    }

    return(
        <div className='container'>
            {/* <div className={mostrar ? 'mostrar' : 'esconder'}> Daria para usar dessa forma, usando CSS pra esconder a div com o texto */}
                {  mostrar &&
                    <p>Texto Texto</p>
                }
            {/* </div> */}
            <button type="button" onClick={trocar}>{mostrar ? "Ocultar Mensagem" : "Mostrar Mensagem"}</button>
        </div>
    )
}