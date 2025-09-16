'use client'

import Button from "@/components/button"
import Card from "@/components/card"
import Input from "@/components/input"
import { ChangeEvent, useEffect, useState } from "react"
import { login } from "@/api/auth"
import {toast} from 'react-toastify'
import { useRouter } from "next/navigation"
import { Bounce } from "react-toastify/unstyled"

export default function LoginForm(){
    const [username, setUsername] = useState<string>("")
    const[password, setPassword] = useState<string>("")
    const route = useRouter()

    /*useEffect(() => {
        console.log(process.env.BASE_URL)
        console.log(process.env.NEXT_PUBLIC_BASE_URL)
    },[])*/

    const handleLogin = async () => {
        const result = await 
        login({
            name: username, 
            password: password
        })
        .then((result) => {
            route.replace("/play")
            })
        .catch((err) => {
            if(err.status == 422){
            toast(err.response.data.message,{
                position: "bottom-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Bounce,
            })
        }
        })
    }
    
    return (
        <Card>
            <div className="flex flex-col gap-3">
                <div>
                    <Input placeholder="Enter username" 
                    value={username} 
                    onChange={(e: ChangeEvent<HTMLInputElement>) => { setUsername(e.target.value)}}/>
                </div>
                <div>
                    <Input placeholder="Enter password"
                    value={password} 
                    onChange={(e) => {setPassword(e.target.value)}}
                    />
                </div>
                <div>
                    <Button onClick={handleLogin}>Login</Button>
                </div>
            </div>
        </Card>
    )
}