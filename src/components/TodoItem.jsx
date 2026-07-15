import React, { Fragment } from 'react';

export function TodoItem({todo, CambiarEstado}){
    const { id, task, completed}= todo;

    const fnCambiarEstado = () => {
        CambiarEstado(id);
    }
    
    return (
        <Fragment>
             <li className="list-group-item"> 
                <input onChange={fnCambiarEstado} type = "checkbox" checked={completed} className='form-check-input me-2'></input>
                {task}
             </li>
        </Fragment>
    )
}