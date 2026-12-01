export type Todo = {
    id: number;
    parent?: number;
    contents: string;
    completed: boolean;
}