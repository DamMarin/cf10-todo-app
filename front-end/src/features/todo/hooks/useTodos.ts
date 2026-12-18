import {useEffect, useState} from "react";
import type {Todo} from "@/features/todo/schemas.ts";
import {createTodo, updateTodo, deleteTodo as deleteTodoApi, deleteAllTodos, getTodos} from "@/features/todo/api.ts";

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
      setError(toMessage(err));
      return false;
    }
  };

    useEffect(() => {
        const controller = new AbortController()

        getTodos()
            .then((data) => {
                if (!controller.signal.aborted) setTodos(data)
            })
            .catch((err) => {
                if (!controller.signal.aborted) setError(toMessage(err))
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false)
            })

        return () => controller.abort();
    }, [])

    const addTodo = (text: string) =>
        run(async () => {
          const created = await createTodo({ text });
          setTodos((prev) => [...prev, created]);
        });

    const editTodo = (id: number, text: string)=>
        run( async () => {
            const updated = await updateTodo(id, {text})
            setTodos((prev) =>
                prev.map((t) => (t.id === id ? updated : t)));
        })

    const toggleTodo = (todo: Todo) =>
        run( async() => {
            const updated = await updateTodo(todo.id, {completed: !todo.completed})
            setTodos((prev) =>
                prev.map((t) => (t.id === todo.id ? updated : t)));
        })

    const deleteTodo = (id: number) =>
        run(async () => {
            await deleteTodoApi(id);
            setTodos((prev) =>
                prev.filter((t) => t.id !== id))
        })

    const clearAll = () =>
        run(async () => {
            await deleteAllTodos();
            setTodos([]);
        })

    return {
        todos,
        loading,
        error,
        addTodo,
        editTodo,
        toggleTodo,
        deleteTodo,
        clearAll
    }

}