import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod"
import Button from "@/shared/ui/Button.tsx";
import {todoFormSchema} from "@/features/todo/schemas.ts";


const TodoForm = () => {

    // const {
    //     register,
    //     handleSubmit,
    //     reset,
    //     setFocus,
    //     formState: {errors, isSubmitting},
    // } = useForm({
    //     resolver: zodResolver(todoFormSchema),
    //     defaultValues: {text: ""}
    // })

    return (
        <>
            <form className="mb-4" noValidate>
                <div className="flex gap-4">
                    <input
                        type="text"
                        placeholder="New task..."
                        className={`flex-1 border rounded px-4 py-2`}
                        autoFocus
                    />
                    <Button type="submit" label="Add"/>
                </div>
            </form>
        </>
    )
}
export default TodoForm