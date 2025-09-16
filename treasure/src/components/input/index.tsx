import { ChangeEventHandler } from "react"

type InputProp = {
    placeholder?: string,
    value?: string,
    onChange?: ChangeEventHandler<HTMLInputElement> 
}

export default function Input({placeholder, value, onChange} : InputProp) {
   
    return <input className="w-full border-1 rounded-sm border-amber-500 p-1" type="text" value={value} onChange={onChange} placeholder={placeholder}/>

}