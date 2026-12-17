
export type ButtonProps = {
    type?: "button" | "submit";
    onClick?: () => void;
    disabled?: boolean;
    label: string;
    addClasses?: string;
}