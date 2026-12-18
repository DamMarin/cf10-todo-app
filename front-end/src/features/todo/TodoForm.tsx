import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod"
import Button from "@/shared/ui/Button.tsx";
import {todoFormSchema, type TodoFormValues} from "@/features/todo/schemas.ts";
import type {TodoFormProps} from "@/features/todo/types.ts";


const TodoForm = ({onAdd}: TodoFormProps) => {

    const {
        register,
        handleSubmit,
        reset,
        setFocus,
        formState: {errors, isSubmitting},
    } = useForm<TodoFormValues>({
        resolver: zodResolver(todoFormSchema),
        defaultValues: {text: ""}
    })

    const onSubmit = async (data: TodoFormValues) => {
        const ok = await onAdd(data.text)
        if (ok) {
            reset()
            setFocus("text")
        }
    }

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)} className="mb-4" noValidate>
                <div className="flex gap-4">
                    <input
                        {...register("text")}
                        type="text"
                        placeholder="New task..."
                        className={`flex-1 border rounded px-4 py-2 ${errors.text ? "border-cf-dark-red ": ""}`}
                        aria-invalid={!!errors.text}
                        autoFocus
                    />
                    <Button type="submit" label={isSubmitting ? "Adding" : "Add"} disabled={isSubmitting}/>
                </div>
                {errors.text && (
                    <p className="text-cf-dark-red text-sm mt-1">{errors.text.message}</p>
                )}
            </form>
        </>
    )
}
export default TodoForm