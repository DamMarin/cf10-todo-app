import type { ButtonProps } from "../types"

const Button = ({
                    type="button",
                    onClick,
                    disabled = false,
                    label, addClasses = ""
}: ButtonProps) => {
    return (
        <>
            <button
                type={type}
                className={
                    `bg-cf-dark-gray opacity-90 hover:opacity-100
                    text-white px-4 py-2 rounded cursor-pointer
                    disabled:opacity-50 disabled:cursor-not-allowed ` + addClasses
                }
                onClick={onClick}
                disabled={disabled}
            >
                {label}
            </button>
        </>
    )
}
export default Button