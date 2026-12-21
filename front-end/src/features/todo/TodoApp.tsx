import TodoForm from "@/features/todo/TodoForm.tsx";
import {useTodos} from "@/features/todo/hooks/useTodos.ts";
import TodoList from "@/features/todo/TodoList.tsx";

const TodoApp = () => {
    const { todos, loading, error, addTodo, deleteTodo, editTodo, toggleTodo, clearAll } = useTodos()

    return (
        <>
            <div className="max-w-sm mx-auto pb-12">
                <h1 className="text-center text-2xl py-4">To-Do List</h1>

                <TodoForm onAdd={addTodo}/>

                <TodoList todos={todos} onToggle={toggleTodo} onEdit={editTodo} onDelete={deleteTodo}/>


                {/*TodoStats*/}

            </div>


        </>
    )
}
export default TodoApp