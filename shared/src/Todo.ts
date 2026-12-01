export type Todo = TodoPost & {
    id: number;
}

export type TodoPost = {
    parent?: number;
    contents: string;
    completed: boolean;
}