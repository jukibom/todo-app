import type {Todo} from "../../../shared/src/Todo.ts";
import {useEffect, useRef, useState} from "react";
import "./TodoItem.css";

type TodoItemProps = {
    todo: Todo;
    onUpdate: (todo: Todo) => void;
    onDelete: (id: number) => void;
};

function TodoItem(props: TodoItemProps) {
    
    const [isEditing, setIsEditing] = useState(false);
    const [draft, setDraft] = useState(props.todo.contents);
    
    useEffect(() => {
        if (isEditing) {
            inputRef.current?.focus();
        }
    }, [isEditing])
    
    const inputRef = useRef<HTMLInputElement>(null);

    function startEdit() {
        setIsEditing(true);
    }
    
    function cancelEdit() {
        setDraft(props.todo.contents);
        setIsEditing(false);
    }
    
    function saveEdit() {
        props.onUpdate({
            ...props.todo,
            contents: draft,
        });

        setIsEditing(false);
    }
    
    return (
        <>
            <div className="todo-row" onClick={startEdit}>
                <input
                    type="checkbox"
                    checked={props.todo.completed}
                    onChange={() => {
                        props.todo.completed = !props.todo.completed;
                        props.onUpdate(props.todo);
                        cancelEdit();
                    }}
                />
    
                {isEditing ? (
                    <input
                        ref={inputRef}
                        className="todo-label editing"
                        value={draft}
                        onChange={(event) => setDraft(event.target.value)}
                        onBlur={saveEdit}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter') {
                                saveEdit();
                            }
                            if (event.key === 'Escape') {
                                cancelEdit();
                            }
                        }}
                    />
                ) : (
                    <span 
                        className={
                            props.todo.completed
                                ? "todo-label completed"
                                : "todo-label"
                        }
                        onClick={startEdit}
                    >
                        {props.todo.contents}
                    </span>
                )}
    
                <button
                    type="button"
                    className="delete-btn"
                    onClick={() => {
                        props.onDelete(props.todo.id);
                        cancelEdit();
                    }}
                >
                    ❌
                </button>
            </div>
        </>
    )
}

export default TodoItem;