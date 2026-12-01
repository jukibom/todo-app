import {useEffect, useState} from "react";
import type {Todo} from "./Model/Todo.ts";

import './App.css'

function App() {
    
    
    // TODO: this needs to sync with backend!
    const [todos, setTodos] = useState<Array<Todo>>([
        { id: 1, contents: "do thing", completed: true },
        { id: 2, contents: "do other thing", completed: false },
    ])
    const [idCounter, setIdCounter] = useState<number>(3)
    
    useEffect(() => {
        fetch("http://localhost:3000/todos")
            .then(response => response.json())
            .then(data => setTodos(data))
    })
    
    return (
        <>
            <h1>TODO LIST</h1>
            <h2>Isn't web dev fun?</h2>

            {/*TODO: Align left (css is centred), add indenting?*/}
            {todos.map(lineItem => 
                <p key={lineItem.id}>
                    <input 
                        type="checkbox" 
                        checked={lineItem.completed} 
                        id={`item-row-${lineItem.id}`} 
                        onChange={() => setTodos(
                            todos.map((todo) => todo.id === lineItem.id 
                                ? { ...todo, completed: !todo.completed } 
                                : todo
                            ))}
                    />

                    {lineItem.id}
                    <label htmlFor={`item-row-${lineItem.id}`}> {lineItem.contents}</label>
                    
                    {/*TODO: actually style this and layout properly*/}
                    <button
                        type="button"
                        className="btn"
                        onClick={() => {
                            setTodos(todos.filter((todo) => todo.id !== lineItem.id))
                        }}
                    >
                        x
                    </button>
                </p>
            )}
            <button
                type="button"
                className="btn"
                onClick={() => {
                    setTodos([...todos, { id: idCounter, completed: false, contents: "New Item" }]);
                    setIdCounter(idCounter + 1);
                }}
            >
                +
            </button>
        </>
    )
}

export default App