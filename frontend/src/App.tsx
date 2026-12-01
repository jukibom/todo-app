import { useState  } from "react";
import './App.css'

function App() {
    
    // TODO: this needs to sync with backend!
    const [todo, setTodo] = useState<Array<string>>(["do thing", "do other thing"])
    
    return (
        <>
            <h1>TODO LIST</h1>
            <h2>Isn't web dev fun?</h2>

            {/*TODO: Align left (css is centred), add indenting?*/}
            {todo.map((item, index) => 
                <>
                    <p key={index}>
                        {item}
                        
                        {/*TODO: actually style this and layout properly*/}
                        <button
                            type="button"
                            className="btn"
                            onClick={() => {
                                setTodo(todo.filter((_, i) => i !== index))
                            }}
                        >
                            x
                        </button>
                    </p>
                </>
            )}
            <button
                type="button"
                className="btn"
                onClick={() => setTodo([...todo, "New Item"])}
            >
                +
            </button>
        </>
    )
}

export default App