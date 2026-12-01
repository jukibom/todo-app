import {useEffect, useState} from "react";
import type {Todo} from "../../../shared/src/Todo.ts";
import TodoItem from "./TodoItem.tsx";
import "./TodoList.css";

function TodoList() {
    
    const [loading, setLoading] = useState<boolean>(true);
    const [todos, setTodos] = useState<Array<Todo>>([]);

    // initial load
    useEffect(() => { loadTodos(); }, [])

    async function sleep(timeMs: number) {
        return new Promise(resolve => setTimeout(resolve, timeMs));
    }
    
    async function loadTodos() {
        await sleep(1000);
        const response = await fetch("http://localhost:3000/todos");
        const todos = await response.json();
        setTodos(todos);
        setLoading(false);
    }
    
    async function createTodo(content: string) {
        try {
            const response = await fetch("http://localhost:3000/todos", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    parent: null,
                    contents: content,
                    completed: false,
                }),
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const newTodo = await response.json();
            setTodos([...todos, newTodo]);
        }
        catch (error) {
            console.error(error);
        }
    }
    
    async function updateTodo(todo: Todo) {
        try {
            const response = await fetch(`http://localhost:3000/todos/${todo.id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        parent: null,
                        contents: todo.contents,
                        completed: todo.completed,
                    }),
                });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const updatedTodo = await response.json();
            setTodos(todos.map(t => t.id === todo.id ? updatedTodo : t));
        }
        catch (error) {
            console.error(error);
        }
    }
    
    async function deleteTodo(id: number) {
        try {
            const response = await fetch(`http://localhost:3000/todos/${id}`,
                {
                    method: "DELETE",
                })

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            setTodos(todos.filter(todo => todo.id !== id));
        }
        catch (error) {
            console.error(error);
        }
    }

    if (loading) {return <p>Loading...</p>}
    return (
        <>
            <div className="todo-list">
                {todos.map(lineItem =>
                    <TodoItem key={lineItem.id} todo={lineItem} onUpdate={updateTodo} onDelete={deleteTodo} />
                )}
                <button
                    type="button"
                    className="add-btn"
                    onClick={() => {
                        createTodo("New Todo");
                    }}
                >
                    ➕
                </button>
            </div>
        </>
    )
}

export default TodoList