import type {Todo} from "@/features/todo/schemas.ts";

export type TodoFormProps = {
    onAdd: (text: string) => Promise<boolean>
}

export type TodoListProps = {
    todos: Todo[];
    onToggle: (todo: Todo) => Promise<boolean>;
    onEdit: (id: number, newText: string) => Promise<boolean>;
    onDelete: (id: number) => Promise<Boolean>
}

// export type TodoItemsProps = {
//     todo: Todo;
//     onToggle: (todo: Todo) => Promise<boolean>;
//     onEdit: (id: number, newText: string) => Promise<boolean>;
//     onDelete: (id: number) => Promise<Boolean>
// }
export type TodoItemsProps = Omit<TodoListProps, "todos"> & {
    todo: Todo;
}

export type TodoEditFormProps = {
    todo: Todo;
    onSave: (text: string) => Promise<Boolean>;
    onCancel: () => void;
}

export type TodoStatsProps = {
    todos: Todo[]
}