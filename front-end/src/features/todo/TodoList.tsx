import type { TodoListProps } from "@/features/todo/types.ts";
import TodoItem from "@/features/todo/TodoItem.tsx";

const TodoList = ({ todos, onToggle, onEdit, onDelete }: TodoListProps) => {
  return (
    <>
      <ul className="space-y-2">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </>
  );
};

export default TodoList;
