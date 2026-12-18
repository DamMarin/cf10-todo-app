import {useState} from "react";
import type {Todo} from "@/features/todo/schemas.ts";
import {createTodo, updateTodo} from "@/features/todo/api.ts";

const toMessage = (err: unknown) => (
    err instanceof Error ? err.message : "Something went wrong")

export const useTodos = () => {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null)

    const run = async (action: () => Promise<void>) => {
        setError(null);
        try {
            await action();
            return true;
        } catch (err) {
            setError(toMessage(err))
            return false;
        }
    };


    const addTodo = (text: string ) => {
        run( async () => {
            const created = await createTodo({text})
            setTodos((prev) => [...prev, created]);
        })
    }

    const editTodo = (id: number, text: string)=> {
        run( async () => {
            const updated = await updateTodo(id, {text})
            setTodos((prev) =>
                prev.map((t) => (t.id === id ? updated : t)));
        })
    }



    return {
        todos,
        loading,
        error,
        addTodo,
        editTodo
    }

}