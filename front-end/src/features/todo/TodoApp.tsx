import TodoForm from "@/features/todo/TodoForm.tsx";
import {useTodos} from "@/features/todo/hooks/useTodos.ts";
import TodoList from "@/features/todo/TodoList.tsx";
import TodoStats from "@/features/todo/TodoStats.tsx";
import Button from "@/shared/ui/Button.tsx";
import {canManage} from "@/features/todo/permissions.ts";

const TodoApp = () => {
    const { todos, loading, error, addTodo, deleteTodo, editTodo, toggleTodo, clearAll } = useTodos()

    return (
        <>
            <div className="max-w-sm mx-auto pb-12">
                <h1 className="text-center text-2xl py-4">To-Do List</h1>

                { canManage() && <TodoForm onAdd={addTodo}/> }

                {error && (
                    <div role="alert" className="text-cf-dark-red text-center text-sm">
                        {error}
                    </div>
                )}

                {loading ? (
                    <p className="text-center text-cf-gray">Loading...</p>
                ):(
                    <>
                        <TodoList todos={todos} onToggle={toggleTodo} onEdit={editTodo} onDelete={deleteTodo}/>
                        <TodoStats todos={todos}/>

                        {canManage() && todos.length > 0 && (
                            <div className="text-end mt-4">
                                <Button addClasses="bg-cf-dark-red" label="Clear All" onClick={clearAll}/>
                            </div>
                        )}

                    </>
                )}
            </div>
        </>
    )
}
export default TodoApp