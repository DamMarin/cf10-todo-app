import type {TodoItemsProps} from "@/features/todo/types.ts";

const TodoItem = ({todo, onToggle, onEdit, onDelete}: TodoItemsProps) => {

    return (
        <>
            <li className="flex items-center justify-between bg-gray-100 rounded">
                <div className="flex flex-1 items-center gap-2">
                    {todo.text}
                </div>
            </li>
        </>
    )
}

export default TodoItem;