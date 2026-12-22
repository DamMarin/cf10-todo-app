import type {Todo, TodoFormValues, TodoUpdate} from "@/features/todo/schemas.ts";
import {authFetch} from "@/shared/keycloak.ts";

const API_URL = import.meta.env.VITE_API_URL

export async function getTodos(): Promise<Todo[]> {
    const res = await authFetch(`${API_URL}/todos/`);
    if (!res.ok) throw new Error("Failed to fetch todos")
    return await res.json();
}

export async function getTodo(id: number): Promise<Todo> {
    const res = await authFetch(`${API_URL}/todos/${id}`)
    if (!res.ok) throw new Error("Failed to fetch todo with id: " + id)
    return await res.json();
}

export async function createTodo(data: TodoFormValues): Promise<Todo> {
    const res = await authFetch(`${API_URL}/todos/`, {
            method: "POST",
            headers: { "Content-Type": "application/json"},
            body: JSON.stringify(data),
        })
    if (!res.ok) throw new Error("Failed to create todo")
    return await res.json()
}

export async function updateTodo(id: number, data: TodoUpdate): Promise<Todo>{
    const res = await authFetch(`${API_URL}/todos/${id}`, {
        method: "PATCH",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error("Failed to update todo")
    return await res.json()
}

export async function deleteTodo(id: number): Promise<void> {
    const res = await authFetch(`${API_URL}/todos/${id}`, {
        method: "DELETE",
    })
    if (!res.ok) throw new Error("Failed to delete todo")
}

export async function deleteAllTodos(): Promise<void> {
    const res = await authFetch(`${API_URL}/todos/`, {
        method: "DELETE",
    })
    if (!res.ok) throw new Error("Failed to delete all todos")
}







