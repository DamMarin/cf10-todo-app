import type {TodoEditFormProps} from "@/features/todo/types.ts";
import {Save, X} from "lucide-react";
import IconButton from "@/shared/ui/IconButton.tsx";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {todoFormSchema, type TodoFormValues} from "@/features/todo/schemas.ts";

const TodoEditForm = ({todo, onSave, onCancel}: TodoEditFormProps) => {

    const {
        register,
        handleSubmit,
        formState: {errors, isSubmitting},
    } = useForm({
        resolver: zodResolver(todoFormSchema),
        defaultValues: {text: todo.text}
        }
    )

    const onSubmit = async (data: TodoFormValues) => {
        if (data.text === todo.text) return onCancel();
        await onSave(data.text)
    }

    return (
        <>
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex-1"
                noValidate>
                <div className="flex flex-1 gap-2">
                    <input
                        {...register("text")}
                        type="text"
                        className={`flex-1 border rounded px-1 ${errors.text ? "border-cf-dark-red" : ""}`}
                        aria-invalid={!!errors.text}
                        onKeyDown={(e) => e.key === "Escape" && onCancel()}
                        autoFocus
                    />
                    <IconButton type={"submit"} icon={<Save size={18}/>} disabled={isSubmitting}/>
                    <IconButton
                        addClasses="text-cf-dark-red"
                        onClick={onCancel}
                        icon={<X size={18}/>}
                    />
                </div>
                {errors.text && <p className="text-cf-dark-red text-xs mt-0">{errors.text.message}</p>}
            </form>
        </>
    )
}

export default TodoEditForm;