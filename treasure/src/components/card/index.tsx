import { ReactNode } from "react"
import { twMerge } from "tailwind-merge"

type CardProp = {
    children : ReactNode
    className? : string
}

export default function Card({children} : CardProp) {
    return (
        <div className={'${twMerge("p-3 border-1 border-gray-400 rounded-lg bg-gray-400 text-black", className)}'}>
        {children}
        </div>

    )
    

}