import React, { Fragment, useEffect, useRef, useState } from 'react';
import { TodoItem } from './TodoItem';
import { v4 as uuid} from "uuid";

const KEY = "todoApp.todos"

export function TodoList(){

    const [todos, setTodos] = useState([])

    const taskRef = useRef();

    useEffect(()=> {
        const storedTodos = JSON.parse(localStorage.getItem(KEY))
        if (storedTodos){
            setTodos(storedTodos)
        }
    },[])

    useEffect(()=>{
        localStorage.setItem(KEY, JSON.stringify(todos))
    }, [todos])

    const agregarTarea = ()=> {
        console.log("AGREGANDO TAREA!")
        const task = taskRef.current.value;
        const id = uuid();

        if (task ==='')return;

        setTodos((prevTodos)=> {
            const newTask ={
                id: id,
                task: task,
                completed: false,
            }
            return [...prevTodos, newTask]
        })
        taskRef.current.value = null;
    }

    const cambiarEstadoTarea = (id)=> {
        console.log("CAMBIAR ESTADO TAREA" + id);
        const newTodos = [...todos];
        const todo = newTodos.find((todo)=> todo.id ===id);
        todo.completed = !todo.completed;
        setTodos(newTodos);
    } 

    const ContarTareasIncompletas = () => {
        return todos.filter((todo) => !todo.completed).length;
    }

    const resumenTareas =() => {
        const cantidad = ContarTareasIncompletas();

        if (cantidad ===1 ){
            return (
            <div className='alert alert-info'>
                Solamente te queda una tarea port terminar!
            </div>
        )
    }
        if (cantidad===0){
            return (
                <div className='alert alert-success'>
                    Felicitaciones! Completaste todas tus tareas.
                </div>
            )

        }
    return(
        <div className='alert alert-info'>
            Te quedan {cantidad} tareas pendientes!
        </div>
    )

}

    const eliminarTareasCompletadas = () =>{
        const newTodos = todos.filter((todo)=> !todo.completed);
        setTodos(newTodos);
    }

    return (
        <Fragment>
            <h1 className='alert alert-info'> LISTADO DE TAREAS</h1>

            <div className='input-group mt-3 mb-3'>
                <input ref={taskRef} type="text" placeholder='Agregar una Tarea..' className='form-control'></input>
                <button onClick={agregarTarea} className='btn btn-success'>
                    <i className="bi bi-plus-circle"></i>
                </button>
                <button onClick={eliminarTareasCompletadas} className='btn btn-success'>
                    <i className="bi bi-trash"></i>
                </button>
            </div>

            <ul className="list-group mb-3">
                {todos.map((todo)=>(
                    <TodoItem todo={todo} key ={todo.id} CambiarEstado={cambiarEstadoTarea}/>
                ))}
            </ul>

            {resumenTareas()}
        </Fragment>
    )
}

