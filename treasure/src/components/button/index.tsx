import { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

type ButtonProp = {
    children: ReactNode,
    className?: string,
    disabled?: boolean,
    onClick?: () => void;
}


export default function Button({children, onClick, disabled, className} : ButtonProp) {
    return <button className={twMerge("w-full cursor-pointer bg-amber-600 rounded-md p-1", className)} onClick={onClick} disabled={disabled}>{children}</button>
}