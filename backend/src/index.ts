import Fastify from "fastify"; 
import cors from "@fastify/cors"

const app = Fastify();

await app.register(cors, { 
    origin: "http://localhost:5173", 
    methods: [ "GET", "POST", "PUT", "DELETE" ] 
});

type Todo = TodoPost & {
    id: number;
}

type TodoPost = {
    parent?: number;
    contents: string;
    completed: boolean;
}

const todos: Todo[] = [
    { id: 1, contents: "Buy milk", completed: false },
    { id: 2, contents: "Walk the dog", completed: true },
    { id: 3, contents: "Do laundry", completed: false },
];

app.get("/todos", async (request, reply) => {
    return reply.code(200).send(todos);
});

app.post("/todos", async (request, reply) => {
    const body = request.body as TodoPost;
    
    const newId = todos.length === 0 
        ? 1 
        : Math.max(...todos.map(t => t.id)) + 1;
    
    const todo: Todo = {
        id: newId,
        parent: body.parent,
        contents: body.contents,
        completed: body.completed,
    };
    
    todos.push(todo);
    
    console.log("Added new todo.");
    console.log(todo);
    console.log(todos);
    
    return reply.code(201).send(todo);
});

app.put("/todos/:id", async (request, reply) => {
    const { id } = request.params as { id: string };
    const body = request.body as TodoPost;
    
    const todo = todos.find(t => t.id === parseInt(id));
    if (!todo) {
        return reply.code(404).send({ error: "Todo not found" });
    }
    
    todo.parent = body.parent;
    todo.contents = body.contents;
    todo.completed = body.completed;

    console.log("Updated todo.");
    console.log(todo);
    console.log(todos);
    
    return reply.code(200).send(todo);
});

app.delete("/todos/:id", async (request, reply) => {
    const { id } = request.params as { id: string };

    const index = todos.findIndex(t => t.id === parseInt(id));
    if (index === -1) {
        return reply.code(404).send({ error: "Todo not found" });
    }

    todos.splice(index, 1);

    console.log(`Deleted todo ${id}.`);
    console.log(todos);

    return reply.code(204).send();
});

app.listen({port: 3000}).catch(err => console.error(err))