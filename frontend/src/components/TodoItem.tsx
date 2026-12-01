import type {Todo} from "../../../shared/src/Todo.ts";
import {useEffect, useRef, useState} from "react";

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
            <input
                type="checkbox"
                checked={props.todo.completed}
                id={`item-row-${props.todo.id}`}
                onChange={() => {
                    props.todo.completed = !props.todo.completed;
                    props.onUpdate(props.todo);
                }}
            />

            {isEditing ? (
                <input
                    ref={inputRef}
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
                <label htmlFor={`item-row-${props.todo.id}`} onClick={startEdit}>
                    {props.todo.contents}
                </label>
            )}

            {/*TODO: actually style this and layout properly*/}
            <button
                type="button"
                className="btn"
                onClick={() => {
                    props.onDelete(props.todo.id);
                }}
            >
                x
            </button>
        </>
    )
}

export default TodoItem;