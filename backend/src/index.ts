import Fastify from "fastify"; 
import cors from "@fastify/cors"

const app = Fastify();

await app.register(cors, { origin: "http://localhost:5173" });

app.get("/todos", async () => {
    return [
        { id: 1, contents: "Buy milk", completed: false },
        { id: 2, contents: "Walk the dog", completed: true },
        { id: 3, contents: "Do laundry", completed: false },
    ]
})

app.listen({ port: 3000 })