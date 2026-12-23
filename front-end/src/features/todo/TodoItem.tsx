import type {TodoItemsProps} from "@/features/todo/types.ts";
import IconButton from "@/shared/ui/IconButton.tsx";
import {Save, Square, SquareCheckBig, SquarePen, Trash} from "lucide-react";
import {useState} from "react";
import TodoEditForm from "@/features/todo/TodoEditForm.tsx";
import {canChange} from "@/features/todo/permissions.ts";

const TodoItem = ({todo, onToggle, onEdit, onDelete}: TodoItemsProps) => {

    const [isEditing, setIsEditing] = useState(false)

    const handleSave = async (text: string) => {
        const ok = await onEdit(todo.id, text)
        if (ok) setIsEditing(false)
        return ok;
    }

    return (
        <>
            <li className="flex items-center justify-between bg-gray-100 rounded p-2">
                { isEditing ? (
                    <>
                        <TodoEditForm todo={todo} onSave={handleSave} onCancel={() => setIsEditing(false)}/>
                    </>
                ) : (
                    <>
                        <div className="flex flex-1 items-center gap-2">
                    <IconButton
                        icon={todo.completed ? <SquareCheckBig size={18} /> : <Square size={18} />}
                        onClick={() => onToggle(todo)}
                        disabled={!canChange(todo)}
                        addClasses="text-green-600"
                    />
                    <span
                       className={todo.completed ? "line-through text-cf-gray" : ""}>
                       {todo.text}
                    </span>
                </div>
                { canChange(todo) && (
                   <div className="flex gap-2">
                        <IconButton
                            icon={<SquarePen size={18} />}
                            onClick={() => setIsEditing(true)}
                            disabled={!todo}
                            addClasses=""
                        />
                        <IconButton
                            icon={<Trash size={18} />}
                            onClick={() => onDelete(todo.id)}
                            disabled={!todo}
                            addClasses="text-cf-dark-red"
                        />
                    </div>
                    )}
                    </>
                )}
            </li>
        </>
    )
}

export default TodoItem;