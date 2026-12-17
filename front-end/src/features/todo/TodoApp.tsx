import TodoForm from "@/features/todo/TodoForm.tsx";

const TodoApp = () => {
    return (
        <>
            <div className="max-w-sm mx-auto pb-12">
                <h1 className="text-center text-2xl py-4">To-Do List</h1>

                <TodoForm/>
                {/*<TodoForm onAdd={addTodo}/>*/}

                {/*TodoList*/}
                {/*TodoStats*/}

            </div>


        </>
    )
}
export default TodoApp