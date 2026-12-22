import type {IconButtonProps} from "@/shared/types.ts";

const IconButton =
    ({type = "button", onClick, disabled = false, icon, addClasses = ""}: IconButtonProps) => {

    return (
        <>
            <button
                type={type}
                className={`opacity-80 hover:opacity-100 disabled:opacity-40 cursor-pointer ` + addClasses}
                onClick={onClick}
                disabled={disabled}
            >
                {icon}
            </button>
        </>
    )
 }

 export default IconButton;