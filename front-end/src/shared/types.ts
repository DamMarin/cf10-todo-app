
export type ButtonProps = {
    type?: "button" | "submit";
    onClick?: () => void;
    disabled?: boolean;
    label: string;
    addClasses?: string;
}

export type IconButtonProps = {
    type?: "button" | "submit";
    onClick?: () => void;
    disabled?: boolean;
    icon: React.ReactNode; //<Trash size={18} />
    addClasses?: string;
}